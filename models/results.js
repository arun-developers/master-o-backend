const DB = require("../database/db");
const { Model } = require("objection");
const tableNames = require("../database/tableNames");

class Results extends Model {
    static get tableName() {
        return tableNames.Results;
    }

    static get relationMappings() {
        const QuizQuestions = require("./quiz_questions");
        return {
            QuizQuestions: {
                relation: Model.HasManyRelation,
                modelClass: QuizQuestions,
                join: {
                    from: `${tableNames.Results}.quiz_id`,
                    to: `${tableNames.QuizQuestions}.quiz_id`
                }
            }
        };
    }
}

module.exports = Results;
