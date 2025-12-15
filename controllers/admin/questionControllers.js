const connection = require("../../database/db");
const Questions = require("../../models/questions");

exports.getAllQuestions = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;

        const [questions, total] = await Promise.all([
            Questions.query().withGraphFetched("skill(selectSkill)")
                .modifiers({
                    selectSkill(builder) {
                        builder.select("id", "skill_name", "is_active");
                    }
                }).limit(limit).offset(offset).orderBy('created_at', "desc"),
            Questions.query().count('id as count').first()
        ]);

        return res.status(200).json({
            status: true,
            message: "Questions fetched successfully",
            data: questions,
            pagination: {
                total: total.count,
                page,
                limit,
                totalPages: Math.ceil(total.count / limit)
            }
        });

    } catch (error) {
        console.error("Error getting questions:", error);
        return res.status(500).json({
            status: false,
            message: "Internal server error",
            error: error.message
        });
    }
};
exports.createQuestion = async (req, res) => {
    const trx = await connection.transaction();
    const { role } = req.user;
    const { question_text, option_a, option_b, option_c, option_d, correct_option, skill_id } = req.body;

    try {
        if (role !== "admin") {
            await trx.rollback();
            return res.status(403).json({
                status: false,
                message: "Access denied. Only admin can create questions."
            });
        }
        if (!question_text || !option_a || !option_b || !option_c || !option_d || !correct_option || !skill_id) {
            await trx.rollback();
            return res.status(400).json({
                status: false,
                message: "All fields are required"
            });
        }
        const payload = { question_text, option_a, option_b, option_c, option_d, correct_option, skill_id };
        const inserted = await Questions.query(trx).insert(payload);

        await trx.commit();
        return res.status(200).json({
            status: true,
            message: "Question(s) created successfully",
            data: inserted
        });
    } catch (error) {
        await trx.rollback();
        console.error("Error creating Question:", error);
        return res.status(500).json({
            status: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

exports.updateQuestion = async (req, res) => {
    const trx = await connection.transaction();
    const { role } = req.user;
    const { id } = req.params;
    const { question_text, option_a, option_b, option_c, option_d, correct_option, skill_id } = req.body;

    try {
        if (role !== "admin") {
            await trx.rollback();
            return res.status(403).json({
                status: false,
                message: "Access denied. Only admin can update questions."
            });
        }

        if (!question_text || !option_a || !option_b || !option_c || !option_d || !correct_option || !skill_id) {
            await trx.rollback();
            return res.status(400).json({
                status: false,
                message: "All fields are required"
            });
        }

        const existing = await Questions.query(trx).findById(id);
        if (!existing) {
            await trx.rollback();
            return res.status(404).json({
                status: false,
                message: "Question not found"
            });
        }

        const payload = { question_text, option_a, option_b, option_c, option_d, correct_option, skill_id };
        const updated = await Questions.query(trx).patchAndFetchById(id, payload);
        await trx.commit();
        return res.status(200).json({
            status: true,
            message: "Question updated successfully",
            data: updated
        });

    } catch (error) {
        await trx.rollback();
        console.error("Error updating Question:", error);

        return res.status(500).json({
            status: false,
            message: "Internal server error",
            error: error.message
        });
    }
};


exports.deleteQuestion = async (req, res) => {
    const trx = await connection.transaction();
    const { role } = req.user;
    const { id } = req.params;

    try {
        if (role !== "admin") {
            await trx.rollback();
            return res.status(403).json({
                status: false,
                message: "Access denied. Only admin can delete questions."
            });
        }

        const existing = await Questions.query(trx).findById(id);
        if (!existing) {
            await trx.rollback();
            return res.status(404).json({
                status: false,
                message: "Question not found"
            });
        }

        await Questions.query(trx).deleteById(id);
        await trx.commit();
        return res.status(200).json({
            status: true,
            message: "Question deleted successfully"
        });

    } catch (error) {
        await trx.rollback();
        console.error("Error deleting question:", error);
        return res.status(500).json({
            status: false,
            message: "Internal server error",
            error: error.message
        });
    }
};
