const connection = require("../../database/db");
const Questions = require("../../models/questions");
const Users = require("../../models/users");


exports.getAllUsers = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;

        const [users, total] = await Promise.all([
            Users.query().select("id", "name", "email", "role", "contact", "is_active", "created_at", "updated_at").limit(limit).offset(offset),
            Users.query().count('id as count').first()
        ]);

        delete users.password;

        return res.status(200).json({
            status: true,
            message: "Users fetched successfully",
            data: users,
            pagination: {
                total: total.count,
                page,
                limit,
                totalPages: Math.ceil(total.count / limit)
            }
        });

    } catch (error) {
        console.error("Error getting users:", error);
        return res.status(500).json({
            status: false,
            message: "Internal server error",
            error: error.message
        });
    }
};
