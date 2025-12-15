const tableNames = require("../tableNames");

function addDefaultColumns(table) {
    table.timestamps(false, true);
}

exports.up = async (knex) => {
    await knex.schema.createTable(tableNames.UserSkills, (table) => {
        table.increments("id").primary();
        table.integer("user_id").unsigned().notNullable().references("id").inTable(tableNames.Users).onDelete("CASCADE");
        table.integer("skill_id").unsigned().notNullable().references("id").inTable(tableNames.Skills).onDelete("CASCADE");
        addDefaultColumns(table);
    });
};

exports.down = async (knex) => {
    await knex.schema.dropTable(tableNames.UserSkills);
};
