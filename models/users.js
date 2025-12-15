const DB = require("../database/db");
const { Model } = require("objection");
const tableNames = require("../database/tableNames");

class Users extends Model {
    static get tableName() {
        return tableNames.Users;
    }
    
    static get relationMappings() {
        const Skills = require("./skills");
        return {
            skills: {
                relation: Model.ManyToManyRelation,
                modelClass: Skills,
                join: {
                    from: `${tableNames.Users}.id`,
                    through: {
                        from: `${tableNames.UserSkills}.user_id`,
                        to: `${tableNames.UserSkills}.skill_id`
                    },
                    to: `${tableNames.Skills}.id`
                }
            }
        };
    }
}

module.exports = Users;
