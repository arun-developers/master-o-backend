const express = require("express");
const router = express.Router();
const SkillControllers = require('../controllers/admin/skillControllers');
const UserController = require("../controllers/admin/UserControllers");
const QuestionController = require("../controllers/admin/questionControllers");
const Authentication = require("../controllers/auth/authControllers");

router.route("/skills").get(Authentication.protect, SkillControllers.getAllSkills);
router.route("/create-skills").post(Authentication.protect, SkillControllers.createSkills);
router.route("/update-skill/:id").post(Authentication.protect, SkillControllers.updateSkill);

router.route("/questions").get(Authentication.protect, QuestionController.getAllQuestions);
router.route("/create-question").post(Authentication.protect, QuestionController.createQuestion);
router.route("/update-question/:id").put(Authentication.protect, QuestionController.updateQuestion);
router.route("/delete-question/:id").delete(Authentication.protect, QuestionController.deleteQuestion);

router.route("/users").get(Authentication.protect, UserController.getAllUsers);

module.exports = router;