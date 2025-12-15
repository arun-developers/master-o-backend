
const tableNames = require("../tableNames");

function addDefaultColumns(table) {
    table.timestamps(false, true);
}
exports.up = async (knex) => {
    await knex.schema.createTable("quizzes", (table) => {
        table.increments("id").primary();
        table.integer("user_id").unsigned().notNullable().references("id").inTable("users").onDelete("CASCADE");
        table.timestamps(false, true);
    });
};

exports.down = async (knex) => {
    await knex.schema.dropTable("quizzes");
};
