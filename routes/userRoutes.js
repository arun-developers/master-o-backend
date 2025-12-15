const express = require("express");
const router = express.Router();
const UserControllers = require('../controllers/users/userControllers');
const Authentication = require("../controllers/auth/authControllers");
const QuizControllers = require("../controllers/users/quizControllers");
const QuestionController = require("../controllers/users/questionControllers");
const ResultControllers = require("../controllers/users/resultControllers");

router.route("/login").post(Authentication.login);
router.route("/create-user").post(UserControllers.createUser);
router.route("/create-quiz").post(Authentication.protect, QuizControllers.createQuiz);
router.route("/questions/skillids").post(Authentication.protect, QuestionController.getQuestionsBySkillIds);
router.route("/result").get(Authentication.protect, ResultControllers.getUserResults);
router.route("/quiz/questions/:quiz_id").get(Authentication.protect, QuizControllers.getQuizByQuizId);
router.route("/quiz/save/option/:quiz_id").post(Authentication.protect, QuizControllers.saveQuizOption);
router.route("/quiz/create-result/:quiz_id").post(Authentication.protect, ResultControllers.saveResults );


module.exports = router;