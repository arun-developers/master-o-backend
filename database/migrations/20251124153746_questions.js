const tableNames = require("../tableNames");

function addDefaultColumns(table) {
    table.timestamps(false, true); // created_at & updated_at
}

exports.up = async (knex) => {
    await knex.schema.createTable(tableNames.Questions, (table) => {
        table.increments("id").primary();
        table.text("question_text").notNullable();
        table.string("option_a").notNullable();
        table.string("option_b").notNullable();
        table.string("option_c").notNullable();
        table.string("option_d").notNullable();
        table.string("correct_option").notNullable();
        table.integer("skill_id").unsigned().notNullable().references("id").inTable(tableNames.Skills).onDelete("CASCADE");
        addDefaultColumns(table);
    });
};

exports.down = async (knex) => {
    await knex.schema.dropTable(tableNames.Questions);
};
