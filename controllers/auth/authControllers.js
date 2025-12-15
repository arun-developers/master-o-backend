const { promisify } = require("util");
const jwt = require("jsonwebtoken");
const Users = require("../../models/users");
const bcrypt = require('bcrypt');
const connection = require("../../database/db");

const signToken = (id) => {
    return jwt.sign({ id: id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN,
    });
};

exports.protect = async (req, res, next) => {
    try {
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
            token = req.headers.authorization.split(" ")[1];
        };
        if (!token) {
            return res.status(404).json({
                status: false,
                message: "You are not logged in. Please log in first to get access!"
            });
        }

        const decodeToken = await promisify(jwt.verify)(token, process.env.JWT_SECRET);
        const signedUser = await Users.query().findById(decodeToken.id);;
        if (!signedUser) {
            return res.status(401).json({
                status: false,
                message: 'The token belonging to the user, does no longer exists'
            })
        }
        req.user = signedUser;
        next();
    } catch (error) {
        console.error("Error in authorization:", error);
        return res.status(401).json({
            status: false,
            message: "Access denied due to unauthorized access!",
            error: error.message
        });
    }
};

exports.login = async (req, res, next) => {
    const trx = await connection.transaction();
    const { email, password } = req.body;
    console.log({ email, password });
    try {
        const user = await Users.query(trx).findOne({ email });
        const verifyPassword = await bcrypt.compare(password, user.password);
        if (!verifyPassword) {
            await trx.rollback()
            return res.status(401).json({
                status: false,
                message: "Invalid credentials!"
            })
        };

        const token = signToken(user.id);
        const signedUser = { ...user, token };
        delete signedUser.password;

        await trx.commit()
        return res.status(200).json({
            status: true,
            message: "User login successfully!",
            data: signedUser
        });

    } catch (error) {
        await trx.rollback()
        console.error("Error in login:", error);
        return res.status(500).json({
            status: false,
            message: "Login failed",
            error: error.message
        });
    }
};