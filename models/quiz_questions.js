const DB = require("../database/db");
const { Model } = require("objection");
const tableNames = require("../database/tableNames");

class QuizQuestions extends Model {
    static get tableName() {
        return tableNames.QuizQuestions;
    }

    static get relationMappings() {
        const Skills = require("./skills");
        const Questions = require("./questions");

        return {
            skill: {
                relation: Model.BelongsToOneRelation,
                modelClass: Skills,
                join: {
                    from: `${tableNames.QuizQuestions}.skill_id`,
                    to: `${tableNames.Skills}.id`
                }
            },
            questions: {
                relation: Model.HasManyRelation,
                modelClass: Questions,
                join: {
                    from: `${tableNames.QuizQuestions}.question_id`,
                    to: `${tableNames.Questions}.id`
                }
            }
        };
    }
}

module.exports = QuizQuestions;
