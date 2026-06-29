const digicardExtension = require("../repository/digicardExtension");
const teacherRepository = require("../repository/teacherRepository");
const schoolRepository = require("../repository/schoolRepository");
const quizRepository = require("../repository/quizRepository");
const teachingActivityRepository = require("../repository/teachingActivityRepository");  
const constant = require("../constants/constant");
const helper = require("../helper/helper");

exports.getTeacherClasses = function (request, callback) {
  teacherRepository.fetchTeacherByID(request, async function (individual_teacher_err, individual_teacher_response) {
      if (individual_teacher_err) {
        console.log(individual_teacher_err);
        callback(individual_teacher_err, individual_teacher_response);
      } else {
        if (individual_teacher_response.Items.length === 0) {
          callback(400, constant.messages.TEACHER_DOESNOT_EXISTS);
        } else {

          const client_class_id = individual_teacher_response.Items[0].teacher_section_allocation.map(({ client_class_id }) =>  client_class_id); 
          console.log("CLIENT CLASS ID : ", client_class_id);

          if(client_class_id.length > 0)
          {
            teacherRepository.fetchTeacherClientClassData(client_class_id, async function (teacher_client_class_err, teacher_client_class_response) {
              if (teacher_client_class_err) {
                console.log(teacher_client_class_err);
                callback(teacher_client_class_err, teacher_client_class_response);
              } else { 
                callback(0, teacher_client_class_response);
              }
            })
          }
          else
          {
            console.log("CLASS ALLOCATION EMPTY");
            callback(400, constant.messages.TEACHER_TO_CLASS_NOT_ALLOCATED)
          }        
        }
      }
    }
  );
};
exports.getTeacherSectionsBasedonClass = function (request, callback) {
  /** FETCH USER BY EMAIL **/ 
  teacherRepository.fetchTeacherByID(
    request,
    async function (individual_teacher_err, individual_teacher_response) {
      if (individual_teacher_err) {
        console.log(individual_teacher_err);
        callback(individual_teacher_err, individual_teacher_response);
      } else {
        if (individual_teacher_response.Items.length === 0) {
          callback(400, constant.messages.TEACHER_DOESNOT_EXISTS);
        } else {

          let section_id = (individual_teacher_response.Items[0].teacher_section_allocation.filter((e) => e.client_class_id == request.data.client_class_id)).map(({ section_id }) => section_id); 
          console.log(section_id); 
          if(section_id.length > 0){
            teacherRepository.fetchTeacherSectionData( 
              section_id,
              async function ( 
                teacher_section_err,
                teacher_section_response
              ) {
                if (teacher_section_err) {
                  console.log(teacher_section_err);
                  callback(teacher_section_err, teacher_section_response);
                } else {
                  callback(0, teacher_section_response)
                }
              })
          }else{
            callback(400, constant.messages.TEACHER_NOT_ALLOCATED_TO_SECTION)
          }
        }
      }
    }
  );
};
exports.getTeacherSubjectsBasedonSection = function (request, callback) {
  /** FETCH USER BY EMAIL **/ 
  teacherRepository.fetchTeacherByID(request, async function (individual_teacher_err, individual_teacher_response) {
      if (individual_teacher_err) {
        console.log(individual_teacher_err);
        callback(individual_teacher_err, individual_teacher_response);
      } else {
        if (individual_teacher_response.Items.length === 0) {
          callback(400, constant.messages.TEACHER_DOESNOT_EXISTS);
        } else {

          let subject_id = individual_teacher_response.Items[0].teacher_info.filter((e) => e.client_class_id == request.data.client_class_id && e.section_id == request.data.section_id && e.info_status === "Active").map(({ subject_id }) => subject_id);  
          console.log("subject_id : ", subject_id); 
          if(subject_id.length > 0){ 
            teacherRepository.fetchTeacherSubjectData( 
              subject_id,
              async function ( 
                teacher_subject_err,
                teacher_subject_response
              ) { 
                if (teacher_subject_err) {
                  console.log(teacher_subject_err);
                  callback(teacher_subject_err, teacher_subject_response);
                } else {
                  callback(0, teacher_subject_response)
                }
              })
          } else {
            callback(403, "No Subjects found"); 
          } 
        }
      }
    }
  );
};
exports.teacherSubjectandActivityCheck = function (request, callback) {
  /** FETCH USER BY EMAIL **/ 
  teacherRepository.fetchTeacherByID(request, async function (individual_teacher_err, individual_teacher_response) {
      if (individual_teacher_err) {
        console.log(individual_teacher_err);
        callback(individual_teacher_err, individual_teacher_response);
      } else {
        if (individual_teacher_response.Items.length === 0) {
          callback(400, constant.messages.TEACHER_DOESNOT_EXISTS);
        } else {

          let allocationCheck = individual_teacher_response.Items[0].teacher_info.filter((e) => e.client_class_id == request.data.client_class_id && e.section_id == request.data.section_id && e.info_status === "Active"); 
          if(allocationCheck.length > 0){

            teacherRepository.fetchTeacherActivityDetails(request, async function (teacher_activity_details_err, teacher_activity_details_res) {
              if (teacher_activity_details_err) {
              console.log(teacher_activity_details_err);
              callback(teacher_activity_details_err, teacher_activity_details_res);
              }else{
                console.log(teacher_activity_details_res.Items);
                callback(200, teacher_activity_details_res.Items); 
              }
            })
          }else{ 
            callback(400, constant.messages.SUBJECT_ISNOT_ALLOCATE_TO_TEACHER); 
          }
        }
      }
    }
  );
};

exports.archiveAndActivateTopicInChapter = function (request, callback) {
    let preOrPost = request.data.learningType === constant.prePostConstans.preLearningVal ? constant.prePostConstans.preLearning : request.data.learningType === constant.prePostConstans.postLearningVal ? constant.prePostConstans.postLearning : "N.A.";
    if(preOrPost != "N.A.")
    {
        teachingActivityRepository.fetchTeachingActivity(request, async function (teachActivity_err, teachActivity_response) {
            if (teachActivity_err) { 
                console.log(teachActivity_err);
                callback(teachActivity_err, teachActivity_response);
            } else {
                console.log("TEACHER ACTIVITY : ", teachActivity_response);
                
                if(teachActivity_response.Items.length > 0)
                {
                    /** UPDATE ACTIVITY **/
                    console.log("PRE OR POST : ", preOrPost);
    
                    let AllChapter = teachActivity_response.Items[0].chapter_data;
                    let archIndex;
                    let chapterIndex = await AllChapter.findIndex(Chap => Chap.chapter_id === request.data.chapter_id);
                    console.log("CHAPTER INDEX : ", chapterIndex);
                    console.log("ALL CHAPTER : ", AllChapter);
    
                    if(chapterIndex >= 0)
                    {
                        if(request.data.isArchived === "Yes")
                        {
                            AllChapter[chapterIndex][preOrPost].archivedTopics.push(request.data.topic_id);
                        }
                        else
                        {
                            archIndex = await AllChapter[chapterIndex][preOrPost].archivedTopics.findIndex(arTop => arTop === request.data.topic_id);
                            if(archIndex >= 0)
                            {
                                AllChapter[chapterIndex][preOrPost].archivedTopics.splice(archIndex, 1);
                            }              
                        }
    
                        AllChapter[chapterIndex][preOrPost].archivedTopics = helper.removeDuplicates(AllChapter[chapterIndex][preOrPost].archivedTopics);
                    }
                    else
                    {
                        if(request.data.learningType === constant.prePostConstans.preLearningVal)
                        {
                            AllChapter.push({
                                chapter_id : request.data.chapter_id,
                                chapter_locked : "Yes",
                                pre_learning : {
                                    unlocked_digicard: {},
                                    archivedTopics: [request.data.topic_id]
                                },
                                post_learning : {
                                    unlocked_digicard: [],
                                    archivedTopics: []
                                },
                            })
                        }
                        else
                        {
                            AllChapter.push({
                                chapter_id : request.data.chapter_id,
                                chapter_locked : "Yes",
                                pre_learning : {
                                    unlocked_digicard: {},
                                    archivedTopics: []
                                },
                                post_learning : {
                                    unlocked_digicard: [],
                                    archivedTopics: [request.data.topic_id]
                                },
                            })
                        }                    
                    }
    
                    console.log("END ALL CHAPTER : ", AllChapter);
    
                    /** UPDATE AUTOMATED CHAPTER LOCKED **/
                    request.data.activity_id = teachActivity_response.Items[0].activity_id;
                    request.data.chapter_data = AllChapter;
                    teachingActivityRepository.updateTeachingActivity(request, async function (updateActivity_err, updateActivity_response) {
                        if (updateActivity_err) { 
                            console.log(updateActivity_err);
                            callback(updateActivity_err, updateActivity_response);
                        } else {
                            console.log("Topic updated in teacher activity!");
                            callback(0, 200);
                        }
                    })
                    /** END UPDATE AUTOMATED CHAPTER LOCKED **/
                }
                else
                {
                    /** ADD NEW ACTIVITY **/
                    if(request.data.learningType === constant.prePostConstans.preLearningVal)
                    {
                        request.data.chapter_data = [{
                            chapter_id : request.data.chapter_id,
                            chapter_locked : "Yes",
                            pre_learning : {
                                unlocked_digicard: {},
                                archivedTopics: [request.data.topic_id]
                            },
                            post_learning : {
                                unlocked_digicard: [],
                                archivedTopics: []
                            },
                        }]
                    }
                    else
                    {
                        request.data.chapter_data = [{
                            chapter_id : request.data.chapter_id,
                            chapter_locked : "Yes",
                            pre_learning : {
                                unlocked_digicard: {},
                                archivedTopics: []
                            },
                            post_learning : {
                                unlocked_digicard: [],
                                archivedTopics: [request.data.topic_id]
                            },
                        }]
                    }
                    
                    teachingActivityRepository.addTeachingActivity(request, async function (addActivity_err, addActivity_response) {
                        if (addActivity_err) { 
                            console.log(addActivity_err);
                            callback(addActivity_err, addActivity_response);
                        } else {
                            console.log("Added new teacher activity!");
                            callback(0, 200);
                        }
                    })
                    /** ADD NEW ACTIVITY **/
                }                      
            }
        })
    }
    else
    {
        console.log(constant.messages.INVALID_DATA, request.data.learningType);
        callback(400, constant.messages.INVALID_DATA);
    }    
}

exports.getTeacherPreLearningPermissions = function (request, callback) {
    teacherRepository.fetchTeacherByID(request, async function (teacherData_err, teacherData_response) {
        if (teacherData_err) {
          console.log(teacherData_err);
          callback(teacherData_err, teacherData_response);
        } else {
            request.data.school_id = teacherData_response.Items[0].school_id;
            schoolRepository.getSchoolDetailsById(request, (schoolDataErr, schoolDataRes) => {
                if(schoolDataErr)
                {
                    console.log(schoolDataErr);
                    callback(schoolDataErr, schoolDataRes);
                }
                else
                {   
                    if(schoolDataRes.Items[0].pre_quiz_config)
                    {
                        let preQuizConfig = schoolDataRes.Items[0].pre_quiz_config;
                        teachingActivityRepository.fetchTeachingActivity(request, async function (teachActivity_err, teachActivity_response) {
                            if (teachActivity_err) { 
                                console.log(teachActivity_err);
                                callback(teachActivity_err, teachActivity_response);
                            } else {
                                console.log("TEACHER ACTIVITY : ", teachActivity_response);
                                
                                /** CHECK DIGICARDS UNLOCK **/
                                let chapterActivity = teachActivity_response.Items.length > 0 ? teachActivity_response.Items[0].chapter_data.filter(ce => ce.chapter_id === request.data.chapter_id) : [];
                                let unlockDigicards = chapterActivity.length > 0 ? chapterActivity[0].pre_learning.unlocked_digicard : {};
                                let unlockTopicDigicard = unlockDigicards.topics ? unlockDigicards.topics : [];
                                /** CHECK DIGICARDS UNLOCK **/

                                // let quizExist = chapterActivity.length > 0 ? chapterActivity[0].pre_learning.quizzes : [];

                                /** CHECK QUIZ EXIST **/
                                request.data.learningType = constant.prePostConstans.preLearningVal;
                                quizRepository.fetchQuizData(request, async function (quizData_err, quizData_res)
                                {
                                    if(quizData_err)
                                    {
                                        console.log(quizData_err);
                                        callback(quizData_err, quizData_res);
                                    }
                                    else
                                    {
                                        console.log("QUIZ DATA : ", quizData_res);
                                        if(quizData_res.Items.length > 0)
                                        {
                                            console.log(constant.messages.PRE_QUIZ_ALREADY_GENERATED);
                                            callback(400, constant.messages.PRE_QUIZ_ALREADY_GENERATED);
                                        }
                                        else
                                        {
                                            if(preQuizConfig.unlock_digicard_mandatory === "Yes" && unlockTopicDigicard.length <= 0)
                                            {
                                                console.log(constant.messages.DIGICARD_UNLOCK_MANDATORY);
                                                callback(400, constant.messages.DIGICARD_UNLOCK_MANDATORY);
                                            }
                                            else
                                            {
                                                /** SET FINAL RESPONSE **/               
                                                let response = {
                                                    preLearning : {
                                                        quizModes : [],
                                                        quizType : [],
                                                        quizVarient : [],
                                                    }
                                                }

                                                let preQuizMode = [];
                                                let preQuizType = [];   
                                                let preQuizVarient = [];                                 

                                                preQuizType.push(preQuizConfig.automated_type === "Enabled" ? constant.prePostConstans.automatedType : "N.A.");
                                                preQuizType.push(preQuizConfig.express_type === "Enabled" ? constant.prePostConstans.expressType : "N.A.");
                                                preQuizType.push(preQuizConfig.manual_type === "Enabled" ? constant.prePostConstans.manualType : "N.A.");

                                                preQuizMode.push(preQuizConfig.offline_mode === "Enabled" ? constant.prePostConstans.offlineMode : "N.A.");
                                                preQuizMode.push(preQuizConfig.online_mode === "Enabled" ? constant.prePostConstans.onlineMode : "N.A.");

                                                preQuizVarient.push(preQuizConfig.randomized_order_varient === "Enabled" ? constant.prePostConstans.randomOrder : "N.A.");
                                                preQuizVarient.push(preQuizConfig.randomized_questions_varient === "Enabled" ? constant.prePostConstans.randomQuestion : "N.A.");

                                                response.preLearning.quizModes = preQuizMode.filter(qMode => qMode !== "N.A.");
                                                response.preLearning.quizType = preQuizType.filter(qType => qType !== "N.A.");
                                                response.preLearning.quizVarient = preQuizVarient.filter(qVar => qVar !== "N.A.");

                                                response.preLearning.concept_mandatory = preQuizConfig.concept_mandatory;
                                                response.preLearning.min_qn_at_topic_level = preQuizConfig.min_qn_at_topic_level;
                                                response.preLearning.min_qn_at_chapter_level = preQuizConfig.min_qn_at_chapter_level;

                                                console.log("PERMISSIONS : ", JSON.stringify(response));
                                                callback(0, response);
                                                /** END SET FINAL RESPONSE **/
                                            }
                                        }
                                    }
                                })
                                /** END CHECK QUIZ EXIST **/                                                              
                            }
                        })
                    }  
                    else
                    {
                        console.log(constant.messages.SCHOOL_DOESNT_HAVE_PREQUIZ_CONFIG);
                        callback(400, constant.messages.SCHOOL_DOESNT_HAVE_PREQUIZ_CONFIG);
                    }     
                }
            })
        }
    })
}

exports.generateQuizForPreAndPost = (request, callback) => {
    
    if(request.data.learningType === constant.prePostConstans.preLearningVal)
    {
        /** PRE LEARNING **/
        /** CHECK PRE QUIZ EXIST **/
        quizRepository.fetchQuizData(request, async function (quizData_err, quizData_res)
        {
            if(quizData_err)
            {
                console.log(quizData_err);
                callback(quizData_err, quizData_res);
            }
            else
            {
                console.log("QUIZ LENGTH : ", quizData_res);
                if(quizData_res.Items.length > 0)
                {
                    console.log(constant.messages.PRE_QUIZ_ALREADY_GENERATED);
                    callback(400, constant.messages.PRE_QUIZ_ALREADY_GENERATED);
                }
                else
                {                    
                    quizRepository.addQuiz(request, async function (addQuiz_err, addQuiz_response) {
                        if (addQuiz_err) {
                            console.log(addQuiz_err);
                            callback(addQuiz_err, addQuiz_response);
                        } else {
                            console.log("QUIZ GENERATED!");
                            callback(0, 200);
                        }
                    })                    
                }
            }
        })
        /** END CHECK PRE QUIZ EXIST **/ 
        /** END PRE LEARNING **/      
    }
    else if(request.data.learningType === constant.prePostConstans.postLearningVal)
    {
        /** POST LEARNING **/   
        quizRepository.addQuiz(request, async function (addQuiz_err, addQuiz_response) {
            if (addQuiz_err) {
                console.log(addQuiz_err);
                callback(addQuiz_err, addQuiz_response);
            } else {
                console.log("QUIZ GENERATED!");
                callback(0, 200);
            }
        })    
        /** END POST LEARNING **/
    }
    else
    {
        console.log(constant.messages.INVALID_DATA);
        callback(400, constant.messages.INVALID_DATA);
    }
}

exports.addteacherDigicardExtension = function (request, callback) {
    /** FETCH EXTENSION **/
    quizRepository.addQuiz(request, async function (digiExtension_err, digiExtension_response) {
        if (digiExtension_err) {
            console.log(digiExtension_err);
            callback(digiExtension_err, digiExtension_response);
        } else {
            if(digiExtension_response.Items.length > 0)
            {
                /** UPDATE EXTENSION **/
                
                /** END UPDATE EXTENSION **/
            }
            else
            {
                /** ADD EXTENSION **/
                
                /** END ADD EXTENSION **/
            }
        }
    })
    /** END FETCH EXTENSION **/
}