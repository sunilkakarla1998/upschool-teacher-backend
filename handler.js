const http = require("http");
const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
dotenv.config();
const cors = require('cors');

const commonController = require('./controller/commonController');
const digicardController = require('./controller/digicardController');
const studentController = require('./controller/studentController');
const topicController = require('./controller/topicController');
const chapterController = require('./controller/chapterController');
const unitController = require('./controller/unitController');
const classController = require('./controller/classController');
const schoolController = require('./controller/schoolController');
const userController = require('./controller/userController');
const conceptController = require('./controller/conceptController');
const subjectController = require('./controller/subjectController');
const teacherController = require('./controller/teacherController');
const questionController = require('./controller/questionController');
const validator = require('./middleware/validator');

app.use(bodyParser.urlencoded({
    limit: '50mb',
    extended: true,
    parameterLimit: 100000,
}));

app.use(bodyParser.json({
    limit: '50mb'
}));

app.use(bodyParser.json({
    type: "application/vnd.api+json",
}));

app.use(cors());

/** Login **/
app.post("/v1/login", commonController.userLogin); 
app.post("/v1/loginWithOTP", commonController.userLoginWithoutPassword);
app.post("/v1/validateOTP", commonController.validateUserOtp);
app.post("/v1/logout", validator.validUser, commonController.userLogout);
app.post("/v1/resetOrCreatePassword", validator.validUser, commonController.resetOrCreatePassword); 
app.post("/v1/changePassword", validator.validUser, commonController.changePassword);

/** SYLLABUS (SUBJECT) **/
app.post("/v1/fetchUnitsandChaptersBasedonSubjects", validator.validUser, subjectController.fetchUnitsandChaptersBasedonSubjects);
app.post("/v1/fetchTopicsBasedonChapter",  validator.validUser, chapterController.fetchTopicsBasedonChapter); 
app.post("/v1/fetchDigicardsBasedonTopic", validator.validUser, topicController.fetchDigicardsBasedonTopic); 
app.post("/v1/fetchIndividualDigiCard", validator.validUser, digicardController.fetchIndividualDigiCard);
app.post("/v1/fetchRelatedDigiCards", validator.validUser, digicardController.fetchRelatedDigiCards);
app.post("/v1/fetchTopicAndNoOfQuestions", validator.validUser, subjectController.fetchTopicAndNoOfQuestions);
app.post("/v1/fetchAllStudents", validator.validUser, studentController.fetchAllStudents);

app.post("/v1/unlockChapterPreLearning", validator.validUser, chapterController.unlockChapterPreLearning);
app.post("/v1/chapterUnlock", validator.validUser, chapterController.chapterUnlock); 
app.post("/v1/topicUnlock", validator.validUser, topicController.topicUnlock); 
app.post("/v1/digicardUnlock", validator.validUser, digicardController.digicardUnlock);  
app.post("/v1/fetchAvailableNumOfQuestions", validator.validUser, questionController.fetchAvailableNumOfQuestions); 

app.post("/v1/fetchTeacherClasses", validator.validUser, teacherController.fetchTeacherClasses); 
app.post("/v1/fetchTeacherSectionsBasedonClass", validator.validUser, teacherController.fetchTeacherSectionsBasedonClass); 
app.post("/v1/fetchTeacherSubjectsBasedonSection", validator.validUser, teacherController.fetchTeacherSubjectsBasedonSection);

/** TEACHER ACTIVITY **/
app.post("/v1/archivedActiveTopicsInChapter", validator.validUser, teacherController.archivedActiveTopicsInChapter);
app.post("/v1/getPreGrantedTeacherPermissions", validator.validUser,teacherController.getPreGrantedTeacherPermissions); 
app.post("/v1/generatePrePostQuiz",  validator.validUser, teacherController.generatePrePostQuiz);

/** DIGICARD EXTENSION **/
app.post("/v1/fetchAllPreTopicDigicards", validator.validUser, digicardController.fetchAllPreTopicDigicards);
app.post("/v1/addDigicardExtension", validator.validUser, teacherController.addDigicardExtension); 

const NODE_ENV = process.env.NODE_ENV || 'development';

if (NODE_ENV === 'development') {

    app.set("port", process.env.PORT || 3002);
    let server = http.createServer(app);

    server.listen(app.get("port"), "0.0.0.0", () => {
        console.log(`Express server listening on http://localhost:${app.get("port")}`);
    });
    
}
else {
    const serverless = require("serverless-http");
    module.exports.upschoolTeacherServer = serverless(app);
}