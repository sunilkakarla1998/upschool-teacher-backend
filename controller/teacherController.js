const teacherServices = require("../services/teacherServices");

exports.fetchTeacherClasses = (req, res, next) => {
    let request = req.body;    
    teacherServices.getTeacherClasses(request, function (teacher_class_err, teacher_class_response) {
        if (teacher_class_err) { 
            res.status(teacher_class_err).json(teacher_class_response); 
        } else {
            console.log("Classes Allocated to Teacher fetched Successfully"); 
            res.json(teacher_class_response);
        }
    });
};
exports.fetchTeacherSectionsBasedonClass = (req, res, next) => {
    let request = req.body;
    request["token"] = req.header('Authorization');
    
    teacherServices.getTeacherSectionsBasedonClass(request, function (teacher_section_err, teacher_section_response) {
        if (teacher_section_err) { 
            res.status(teacher_section_err).json(teacher_section_response); 
        } else {
            console.log("Sections Allocated to Teacher fetched Successfully"); 
            res.json(teacher_section_response);
        }
    });
};
exports.fetchTeacherSubjectsBasedonSection = (req, res, next) => {
    let request = req.body;
    request["token"] = req.header('Authorization');
    
    teacherServices.getTeacherSubjectsBasedonSection(request, function (teacher_subject_err, teacher_subject_response) {
        if (teacher_subject_err) { 
            res.status(teacher_subject_err).json(teacher_subject_response); 
        } else {
            console.log("Subjects Allocated to Teacher fetched Successfully"); 
            res.json(teacher_subject_response);
        }
    });
};
exports.fetchDigicardsBasedonTopic = (req, res, next) => {
    let request = req.body;
    request["token"] = req.header('Authorization');
    
    teacherServices.getDigicardsBasedonTopic(request, function (individual_topic_err, individual_topic_response) {
        if (individual_topic_err) {
            res.status(individual_topic_err).json(individual_topic_response);
        } else {
            console.log("Topic related Concepts Fetched Successfully");
            res.json(individual_topic_response);
        }
    });
};

exports.archivedActiveTopicsInChapter = (req, res, next) => {
    let request = req.body;    
    teacherServices.archiveAndActivateTopicInChapter(request, function (archiveTopic_err, archiveTopic_response) {
        if (archiveTopic_err) {
            res.status(archiveTopic_err).json(archiveTopic_response);
        } else {
            console.log("Topic Status Changed In Teacher Activity!");
            res.json(archiveTopic_response);
        }
    });
};

exports.getPreGrantedTeacherPermissions = (req, res, next) => {
    let request = req.body;    
    teacherServices.getTeacherPreLearningPermissions(request, function (permission_err, permission_response) {
        if (permission_err) {
            res.status(permission_err).json(permission_response);
        } else {
            console.log("Got granted teacher permission!");
            res.json(permission_response);
        }
    });
};

exports.addDigicardExtension = (req, res, next) => {
    let request = req.body;    
    teacherServices.addteacherDigicardExtension(request, function (digiExtension_err, digiExtension_response) {
        if (digiExtension_err) {
            res.status(digiExtension_err).json(digiExtension_response);
        } else {
            console.log("Digicatd extension added!");
            res.json(digiExtension_response);
        }
    });
};

exports.generatePrePostQuiz = (req, res, next) => {
    let request = req.body;    
    teacherServices.generateQuizForPreAndPost(request, function (genrQuiz_err, genrQuiz_response) {
        if (genrQuiz_err) {
            res.status(genrQuiz_err).json(genrQuiz_response);
        } else {
            console.log("Quiz Generated!");
            res.json(genrQuiz_response);
        }
    });
};