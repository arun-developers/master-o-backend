const connection = require("../../database/db");
const Questions = require("../../models/questions");

exports.getQuestionsBySkillIds = async (req, res) => {
    const trx = await connection.transaction();
    const { skill_ids } = req.body;

    try {
        if (!skill_ids || !Array.isArray(skill_ids) || skill_ids.length === 0) {
            await trx.rollback();
            return res.status(400).json({
                status: false,
                message: "Please select skills!"
            });
        }

        const questions = await Questions.query(trx).whereIn("skill_id", skill_ids).orderBy("created_at", "desc");
        await trx.commit();
        return res.status(200).json({
            status: true,
            message: "Questions fetched successfully",
            data: questions
        });

    } catch (error) {
        await trx.rollback();
        console.log("Error in fetching questions!", error);
        return res.status(500).json({
            status: false,
            message: "Internal server error",
            error: error.message
        });
    }
};
