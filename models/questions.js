const { Model } = require("objection");
const tableNames = require("../database/tableNames");

class Questions extends Model {
    static get tableName() {
        return tableNames.Questions;
    }

    static get relationMappings() {
        const Skills = require("./skills");
        return {
            skill: {
                relation: Model.BelongsToOneRelation,
                modelClass: Skills,
                join: {
                    from: `${tableNames.Questions}.skill_id`,
                    to: `${tableNames.Skills}.id`
                }
            }
        };
    }
}

module.exports = Questions;
