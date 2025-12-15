const Users = require("../../models/users");
const bcrypt = require("bcrypt");
const connection = require("../../database/db");
const UserSkills = require("../../models/user_skills");

exports.createUser = async (req, res, next) => {
    const trx = await connection.transaction();
    const { name, email, password, contact, role = 'user' } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const payload = { name, email, password: hashedPassword, contact, role };
        const createdUser = await Users.query(trx).insert(payload);

        // if (skill_ids.length > 0) {
        //     const skillRecords = skill_ids.map((skill_id) => ({
        //         user_id: createdUser.id,
        //         skill_id
        //     }));
        //     await connection("user_skills").transacting(trx).insert(skillRecords);
        // }

        // const userWithSkills = await Users.query(trx).findById(createdUser.id).withGraphFetched("skills");
        await trx.commit();
        return res.status(201).json({
            status: true,
            message: "User created successfully",
            data: createdUser
        });

    } catch (error) {
        await trx.rollback();
        console.log("Error in user creation", error);
        return res.status(500).json({
            status: false,
            message: "Internal server error",
            error: error.message
        });
    }
};