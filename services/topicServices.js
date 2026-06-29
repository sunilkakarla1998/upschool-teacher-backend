const fs = require("fs");
const dynamoDbCon = require("../awsConfig");
const topicRepository = require("../repository/topicRepository");
const chapterRepository = require("../repository/chapterRepository");
const teacherRepository = require("../repository/teacherRepository");
const conceptRepository = require("../repository/conceptRepository");
const digicardRepository = require("../repository/digicardRepository");
const commonServices = require("../services/commonServices");
const constant = require("../constants/constant");
const helper = require("../helper/helper");
const { nextTick } = require("process");

exports.topicUnlockService = async function (request, callback) {
  /** FETCH USER BY EMAIL **/
  console.log("request : ", request);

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
          let teacher_info =
            individual_teacher_response.Items[0].teacher_info.filter(
              (e) =>
                e.client_class_id == request.data.client_class_id &&
                e.section_id == request.data.section_id &&
                e.subject_id == request.data.subject_id
            );
          if (teacher_info.length === 0) {
            callback(
              400,
              constant.messages.CLASS_SECTION_SUBJECT_COMBO_DOESNT_EXIST
            );
          } else {
            let chapter_data = teacher_info[0].chapter_data.filter(
              (e) => e.chapter_id == request.data.chapter_id
            );
            if (chapter_data.length == 0) {
              callback(400, constant.messages.CHAPTER_COMBO_DOESNT_EXISTS);
            } else {
              // Check for Post Learning - topic_details Here :

              let topic_data =
                chapter_data[0].post_learning.topic_details.filter(
                  (e) => e.topic_id == request.data.topic_id
                );
              let tempObj;
              if (topic_data.length == 0) {
                tempObj = {
                  topic_id: request.data.topic_id,
                  topic_locked: request.data.topic_locked,
                  due_date: {
                    yyyy_mm_dd: request.data.topic_locked == "Yes" ? "yyyy_mm_dd" : request.data.due_date,
                    dd_mm_yyyy: request.data.topic_locked == "Yes" ? "dd_mm_yyyy" : helper.change_dd_mm_yyyy(request.data.due_date),
                }, 
                };
                chapter_data[0].post_learning.topic_details.push(tempObj);
              } else { 
                chapter_data[0].post_learning.topic_details.forEach( 
                  (ele, i) => {
                    if (ele.topic_id == request.data.topic_id) {
                      chapter_data[0].post_learning.topic_details[i] = {
                        topic_id: request.data.topic_id,
                        topic_locked: request.data.topic_locked,
                        due_date: {
                            yyyy_mm_dd: request.data.topic_locked == "Yes" ? "yyyy_mm_dd" : request.data.due_date,
                            dd_mm_yyyy: request.data.topic_locked == "Yes" ? "dd_mm_yyyy" : helper.change_dd_mm_yyyy(request.data.due_date),
                        },
                      };
                    }
                  }
                );
              }
            }

            teacher_info[0].chapter_data.forEach((ele, i) => {
              if (ele.chapter_id == request.data.chapter_id) {
                teacher_info[0].chapter_data[i] = chapter_data[0];
              }
            });
            individual_teacher_response.Items[0].teacher_info.forEach(
              (ele, i) => {
                if (
                  ele.client_class_id == request.data.client_class_id &&
                  ele.section_id == request.data.section_id &&
                  ele.subject_id == request.data.subject_id
                ) {
                  individual_teacher_response.Items[0].teacher_info[i] =
                    teacher_info[0];
                }
              }
            );
            teacherRepository.updateTeacherInfo(
              {
                teacher_info: individual_teacher_response.Items[0].teacher_info,
                teacher_id: request.data.teacher_id,
              },
              async function (teacher_info_err, teacher_info_response) {
                if (teacher_info_err) {
                  console.log(teacher_info_err);
                  callback(teacher_info_err, teacher_info_response);
                } else {
                  console.log("Success");
                  callback(0, teacher_info_response);
                }
              }
            );
          }
        }
      }
    }
  );
};
exports.getDigicardsBasedonTopic = async function (request, callback) {

  request === undefined ? callback(400, constant.messages.INVALID_REQUEST) : request.data === undefined ? callback(400, constant.messages.INVALID_REQUEST) : (request.data.topic_id === undefined || request.data.topic_id === "") ? callback(400, constant.messages.INVALID_REQUEST) : 

  /** FETCH USER BY EMAIL **/
  topicRepository.fetchTopicByID(request, async function (single_topic_err, single_topic_response) {
      if (single_topic_err) {
        console.log(single_topic_err);
        callback(single_topic_err, single_topic_response);
      } else {
        conceptRepository.fetchConceptData(single_topic_response.Items[0], async function (topic_related_concept_err, topic_related_concept_response) {
            if (topic_related_concept_err) {
              console.log(topic_related_concept_err);
              callback(topic_related_concept_err, topic_related_concept_response);
            } else {
                let concept_digicard_id = []; 

                topic_related_concept_response.Items.map((e) => { concept_digicard_id.push(...e.concept_digicard_id) }); 
                
                  digicardRepository.fetchDigiCardData(
                    concept_digicard_id,
                    async function (get_digicard_err, get_digicard_res) {
                      if (get_digicard_err) { 
                        console.log(get_digicard_err);
                        callback(get_digicard_err, get_digicard_res);
                      } else {
                        let digicardResponse = get_digicard_res.Items;

                        async function loop2(j) {
                          if (j < digicardResponse.length) {

                            if (digicardResponse[j].digicard_image && digicardResponse[j].digicard_image !== "" && digicardResponse[j].digicard_image !== "N.A." && digicardResponse[j].digicard_image.includes("uploads/")) 
                            {
                                digicardResponse[j].digicard_imageURL = await helper.getS3SignedUrl(digicardResponse[j].digicard_image);
                            }
                            if (digicardResponse[j].digicard_voice_note && digicardResponse[j].digicard_voice_note !== "" && digicardResponse[j].digicard_voice_note !== "N.A." && digicardResponse[j].digicard_voice_note.includes("uploads/")) 
                            {
                                digicardResponse[j].digicard_voice_noteURL = await helper.getS3SignedUrl(digicardResponse[j].digicard_voice_note);
                            }
                            if (digicardResponse[j].digicard_document && digicardResponse[j].digicard_document !== "" && digicardResponse[j].digicard_document !== "N.A." && digicardResponse[j].digicard_document.includes("uploads/")) 
                            {
                                digicardResponse[j].digicard_documentURL = await helper.getS3SignedUrl(digicardResponse[j].digicard_document);
                            }
                            delete digicardResponse[j].digicard_image; 
                            delete digicardResponse[j].digicard_voice_note; 
                            delete digicardResponse[j].digicard_document; 

                            j++;
                            loop2(j);
                          } else {
                            
                            let response = {
                              "Items": digicardResponse
                            }
                            callback(single_topic_err, response);
                          }
                        }
                        loop2(0);
                      }
                    }
                  );
            }
          }
        );
      }
    }
  );
};
