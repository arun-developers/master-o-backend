const tableNames = require("../tableNames");

function addDefaultColumns(table) {
    table.timestamps(false, true);
}

exports.up = async (knex) => {
    await knex.schema.createTable(tableNames.QuizQuestions, (table) => {
        table.increments("id").primary();
        table.string("selected_option").nullable();
        table.enum("status", ["selected", "skipped", "unattempted"]).defaultTo("unattempted").notNullable();
        table.integer("question_id").unsigned().notNullable().references("id").inTable(tableNames.Questions).onDelete("CASCADE");
        table.integer("quiz_id").unsigned().notNullable().references("id").inTable(tableNames.Quizzes).onDelete("CASCADE");
        table.integer("user_id").unsigned().notNullable().references("id").inTable(tableNames.Users).onDelete("CASCADE");
        table.integer("skill_id").unsigned().notNullable().references("id").inTable(tableNames.Skills).onDelete("CASCADE");
        addDefaultColumns(table);
    });
};

exports.down = async (knex) => {
    await knex.schema.dropTable(tableNames.QuizQuestions);
};
