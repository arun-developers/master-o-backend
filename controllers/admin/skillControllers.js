const Users = require("../../models/users");
const Skills = require("../../models/skills");
const connection = require("../../database/db");
const Questions = require("../../models/questions");

exports.createSkills = async (req, res) => {
    const trx = await connection.transaction();
    const { role } = req.user;
    const { skills } = req.body;

    try {
        if (role !== "admin") {
            await trx.rollback();
            return res.status(403).json({
                status: false,
                message: "Access denied. Only admin can create skills."
            });
        }
        if (!skills || !Array.isArray(skills) || skills.length === 0) {
            await trx.rollback();
            return res.status(400).json({
                status: false,
                message: "Skills array is required and must not be empty"
            });
        }

        const skillPayload = skills.map((skill) => ({
            skill_name: skill.skill_name?.trim()
        }));

        await connection("skills").transacting(trx).insert(skillPayload);
        await trx.commit();
        return res.status(201).json({
            status: true,
            message: "Skills created successfully"
        });

    } catch (error) {
        await trx.rollback();
        console.error("Error creating skills:", error);
        return res.status(500).json({
            status: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

exports.updateSkill = async (req, res) => {
    const trx = await connection.transaction();
    const { role } = req.user;
    const id = req.params.id;
    const { skill, is_active } = req.body;

    try {
        if (role !== "admin") {
            await trx.rollback();
            return res.status(403).json({
                status: false,
                message: "Access denied. Only admin can update skills."
            });
        }

        if (!skill) {
            await trx.rollback();
            return res.status(400).json({
                status: false,
                message: "Skill name must be required!"
            });
        }

        const findSkill = await Skills.query(trx).findById(id);
        if (!findSkill) {
            await trx.rollback();
            return res.status(404).json({
                status: false,
                message: "Skill not found with this ID"
            });
        }

        const updatedSkill = await Skills.query(trx).updateAndFetchById(id, { skill_name: skill, is_active });

        await trx.commit();
        return res.status(200).json({
            status: true,
            message: "Skills updated successfully",
            data: updatedSkill
        });

    } catch (error) {
        await trx.rollback();
        console.error("Error updating skills:", error);
        return res.status(500).json({
            status: false,
            message: "Internal server error",
            error: error.message
        });
    }
}

exports.getAllSkills = async (req, res) => {
    try {
        const skills = await Skills.query().select("id", "skill_name", "is_active");
        return res.status(200).json({
            status: true,
            message: "Skills fetched successfully",
            data: skills
        });

    } catch (error) {
        console.error("Error getting skills:", error);

        return res.status(500).json({
            status: false,
            message: "Internal server error",
            error: error.message
        });
    }
};















