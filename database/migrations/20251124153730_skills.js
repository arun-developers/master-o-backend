const tableNames = require("../tableNames");

function addDefaultColumns(table) {
    table.timestamps(false, true); // created_at & updated_at
}

exports.up = async (knex) => {
    await knex.schema.createTable(tableNames.Skills, (table) => {
        table.increments("id").primary();
        table.string("skill_name", 255).notNullable();
        table.boolean("is_active").defaultTo(true).notNullable();

        addDefaultColumns(table);
    });
};

exports.down = async (knex) => {
    await knex.schema.dropTable(tableNames.Skills);
};
