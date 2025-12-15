const Results = require("../../models/results");
const QuizQuestions = require("../../models/quiz_questions");
const connection = require("../../database/db");

exports.getUserResults = async (req, res) => {
    const trx = await connection.transaction();
    const { id: user_id, name } = req.user;
    try {
        const results = await Results.query(trx).withGraphFetched("QuizQuestions.skill").where("user_id", user_id);

        if (!results.length) {
            await trx.commit();
            return res.status(200).json({
                status: true,
                message: "No result found",
                data: []
            });
        }
        const formattedResults = results.map(result => {
            const skills = [
                ...new Set(
                    result.QuizQuestions.map((q) => q?.skill?.skill_name || "")
                ),
            ];

            const skipped = result.total_questions - result.attempted;
            const accuracy = result.total_questions ? `${Math.round((result.correct / result.total_questions) * 100)}%` : "0%";

            return {
                id: result.id,
                name,
                skills,
                questions: result.total_questions,
                attempted: result.attempted,
                correct: result.correct,
                incorrect: result.incorrect,
                skipped,
                status: result.status,
                accuracy,
            };
        });

        await trx.commit();
        return res.status(200).json({
            status: true,
            message: "Results fetched successfully",
            data: formattedResults
        });

    } catch (error) {
        await trx.rollback();
        console.error("Error fetching results:", error);
        return res.status(500).json({
            status: false,
            message: "Internal server error",
            error: error.message
        });
    }
};


exports.saveResults = async (req, res) => {
    const trx = await connection.transaction();
    const { id: user_id } = req.user;
    const { quiz_id } = req.params;
    const { quiz_status } = req.body;

    try {
        const attempts = await QuizQuestions.query(trx).where({ user_id, quiz_id }).withGraphFetched("questions");
        if (!attempts.length) {
            await trx.rollback();
            return res.status(404).json({
                status: false,
                message: "No quiz attempts found."
            });
        }
        const total_questions = attempts.length;
        const attempted = attempts.filter(q => q.status === "selected").length;
        let correct = 0;
        attempts.forEach(q => {
            if (
                q.status === "selected" &&
                q.selected_option === q.questions[0].correct_option
            ) {
                correct++;
            }
        });

        const incorrect = attempted - correct;
        const score = correct;
        const status = quiz_status == "completed" ? "completed" : "pending";

        const resultPayload = {
            total_questions,
            attempted,
            correct,
            incorrect,
            score,
            status,
            user_id,
            quiz_id
        };

        const existing = await Results.query(trx).findOne({ user_id, quiz_id });
        let finalResult;

        if (existing) {
            finalResult = await Results
                .query(trx)
                .patchAndFetchById(existing.id, resultPayload);
        } else {
            finalResult = await Results.query(trx).insert(resultPayload);
        }

        await trx.commit();

        return res.status(200).json({
            status: true,
            message: "Result saved successfully",
            data: finalResult
        });

    } catch (error) {
        await trx.rollback();
        console.error("Error saving results:", error);
        return res.status(500).json({
            status: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

