const QuizQuestions = require("../../models/quiz_questions");
const Quizzes = require("../../models/quizzes");
const connection = require("../../database/db");

exports.createQuiz = async (req, res) => {
    const { id: user_id } = req.user;
    const trx = await connection.transaction();
    const { data } = req.body;

    try {
        if (!data || data.length === 0) {
            await trx.rollback();
            return res.status(400).json({
                status: false,
                message: "Please select at least one quiz!"
            });
        }
        const quiz = await Quizzes.query(trx).insert({ user_id });
        const quizId = quiz.id;

        const payload = data.map((q) => ({ ...q, quiz_id: quizId, user_id: user_id }));
        const inserted = await connection("quiz_questions").transacting(trx).insert(payload);
        await trx.commit();
        return res.status(201).json({
            status: true,
            message: "Quiz created successfully",
            data: quizId
        });

    } catch (error) {
        await trx.rollback();
        console.log("Error in creating quiz!", error);
        return res.status(500).json({
            status: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

exports.getQuizByQuizId = async (req, res) => {
    const trx = await connection.transaction();
    const { quiz_id } = req.params;

    try {
        if (!quiz_id) {
            await trx.rollback();
            return res.status(400).json({
                status: false,
                message: "quiz_id is required"
            });
        }

        const quizQuestions = await QuizQuestions.query(trx).where({ quiz_id }).withGraphFetched('questions').select("*");
        await trx.commit();
        return res.status(200).json({
            status: true,
            message: "Quiz fetched successfully",
            data: quizQuestions
        });

    } catch (error) {
        await trx.rollback();
        console.error("Error fetching quiz!", error);
        return res.status(500).json({
            status: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

exports.saveQuizOption = async (req, res) => {
    const trx = await connection.transaction();
    const { id: user_id } = req.user;
    const { quiz_id } = req.params;
    const { selected_option, status, skill_id, question_id } = req.body;

    try {
        const payload = { selected_option, status, skill_id, user_id, quiz_id, question_id };
        const existing = await QuizQuestions.query(trx).findOne({ user_id, quiz_id, skill_id, question_id });
        let result;

        if (existing) {
            result = await QuizQuestions.query(trx).patchAndFetchById(existing.id, { selected_option, status });
        } else {
            result = await QuizQuestions.query(trx).insert(payload);
        }

        await trx.commit();
        return res.status(200).json({
            status: true,
            message: "Saved successfully",
            data: result
        });

    } catch (error) {
        await trx.rollback();
        console.error("Error saving quiz option:", error);
        return res.status(500).json({
            status: false,
            message: "Internal server error",
            error: error.message
        });
    }
};
