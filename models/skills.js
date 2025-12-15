const DB = require("../database/db");
const { Model } = require("objection");
const tableNames = require("../database/tableNames");

class Skills extends Model {
    static get tableName() {
        return tableNames.Skills;
    }

    static get relationMappings() { }
}

module.exports = Skills;
