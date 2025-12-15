const tableNames = require("../tableNames");

function addDefaultColumns(table) {
    table.timestamps(false, true);
}

exports.up = async (knex) => {
    await knex.schema.createTable(tableNames.Results, (table) => {
        table.increments("id").primary();
        table.integer("total_questions").nullable();
        table.integer("attempted").nullable();
        table.integer("correct").nullable();
        table.integer("incorrect").nullable();
        table.integer("score").nullable();
        table.enum("status", ["completed", "pending"]).defaultTo("pending").notNullable();
        table.integer("user_id").unsigned().notNullable().references("id").inTable(tableNames.Users).onDelete("CASCADE");
        table.integer("quiz_id").unsigned().notNullable().references("id").inTable(tableNames.Quizzes).onDelete("CASCADE");
        addDefaultColumns(table);
    });
};

exports.down = async (knex) => {
    await knex.schema.dropTable(tableNames.Results);
};
