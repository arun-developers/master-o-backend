const tableNames = require("../tableNames");

function addDefaultColumns(table) {
    table.timestamps(false, true); // created_at & updated_at
}

exports.up = async (knex) => {
    await knex.schema.createTable(tableNames.Users, (table) => {
        table.increments("id").primary();
        table.string("name", 255).notNullable();
        table.string("email", 255).notNullable().unique();
        table.string("password", 255).notNullable();
        table.string("contact", 20).nullable().unique();
        table.enum("role", ["admin", "user"]).defaultTo("user").notNullable();
        table.boolean("is_active").defaultTo(true).notNullable();

        addDefaultColumns(table);
    });
};

exports.down = async (knex) => {
    await knex.schema.dropTable(tableNames.Users);
};
