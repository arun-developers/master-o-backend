const DB = require("../database/db");
const { Model } = require("objection");
const tableNames = require("../database/tableNames");

class UserSkills extends Model {
    static get tableName() {
        return tableNames.UserSkills;
    }

    static get relationMappings() { }
}

module.exports = UserSkills;
