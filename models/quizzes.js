const DB = require("../database/db");
const { Model } = require("objection");
const tableNames = require("../database/tableNames");

class Quizzes extends Model {
    static get tableName() {
        return tableNames.Quizzes;
    }

    static get relationMappings() {
        const QuizQuestions = require("./quiz_questions");
        return {
            quizQuestions: {
                relation: Model.HasManyRelation,
                modelClass: QuizQuestions,
                join: {
                    from: `${tableNames.Quizzes}.id`,
                    to: `${tableNames.QuizQuestions}.quiz_id`
                }
            }
        };
    }
}

module.exports = Quizzes;
