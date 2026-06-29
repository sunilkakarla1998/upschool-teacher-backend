const dynamoDbCon = require('../awsConfig');
const { TABLE_NAMES } = require('../constants/tables');
const indexName = require('../constants/indexes');
const { DATABASE_TABLE } = require('./baseRepository');
const { successResponse } = require('./baseRepository');
const helper = require('../helper/helper');
const constant = require('../constants/constant');

exports.fetchPreTopicData = function (request, callback) {

    console.log("fetchPreTopicData : ", request);

    dynamoDbCon.getDB(function (DBErr, dynamoDBCall) {
        if (DBErr) {
            console.log("Class Data Database Error");
            console.log(DBErr);
            callback(500, constant.messages.DATABASE_ERROR);
        } else { 
            let docClient = dynamoDBCall;
            let FilterExpressionDynamic = "";
            let ExpressionAttributeValuesDynamic = {};
            
            let chapter_topic_id = request.prelearning_topic_id;
            request["chapter_topic_id"] = chapter_topic_id;
            
            if(chapter_topic_id.length === 1){ 
                let read_params = {
                    TableName: TABLE_NAMES.upschool_topic_table,
                    KeyConditionExpression: "topic_id = :topic_id",
                    FilterExpression: "topic_status = :topic_status AND pre_post_learning = :pre_post_learning",
                    ExpressionAttributeValues: {
                        ":topic_id": chapter_topic_id[0],
                        ":topic_status": "Active",
                        ":pre_post_learning": "Pre-Learning"
                    }, 
                    ProjectionExpression: ["topic_id", "topic_title", "pre_post_learning", "topic_description", "display_name", "topic_concept_id"], 

                }
    
                DATABASE_TABLE.queryRecord(docClient, read_params, callback);

            }else{ 
                console.log("Else");
                chapter_topic_id.forEach((element, index) => { 
                    if(index < chapter_topic_id.length-1){ 
                        FilterExpressionDynamic = FilterExpressionDynamic + "( topic_id = :topic_id"+ index +" AND topic_status = :topic_status  AND pre_post_learning = :pre_post_learning ) OR "
                        ExpressionAttributeValuesDynamic[':topic_id'+ index] = element + '' 
                    } else{
                        FilterExpressionDynamic = FilterExpressionDynamic + "(topic_id = :topic_id"+ index +"  AND topic_status = :topic_status AND pre_post_learning = :pre_post_learning) "
                        ExpressionAttributeValuesDynamic[':topic_id'+ index] = element;
                    }
                });
                ExpressionAttributeValuesDynamic[':topic_status'] = 'Active'
                ExpressionAttributeValuesDynamic[':pre_post_learning'] = 'Pre-Learning' 
                
                let read_params = {
                    TableName: TABLE_NAMES.upschool_topic_table,
                    FilterExpression: FilterExpressionDynamic,
                    ExpressionAttributeValues: ExpressionAttributeValuesDynamic,
                    ProjectionExpression: ["topic_id", "topic_title", "pre_post_learning", "topic_description", "display_name", "topic_concept_id"], 

                }
    
                DATABASE_TABLE.scanRecord(docClient, read_params, callback);

            }

        }
    });
}
exports.fetchPostTopicData = function (request, callback) {

    console.log("fetchPostTopicData : ", request);

    dynamoDbCon.getDB(function (DBErr, dynamoDBCall) {
        if (DBErr) {
            console.log("Class Data Database Error");
            console.log(DBErr);
            callback(500, constant.messages.DATABASE_ERROR);
        } else { 
            let docClient = dynamoDBCall;
            let FilterExpressionDynamic = "";
            let ExpressionAttributeValuesDynamic = {};
            
            let chapter_topic_id = (request.postlearning_topic_id);

            if(chapter_topic_id.length === 1){
                let read_params = {
                    TableName: TABLE_NAMES.upschool_topic_table,
                    KeyConditionExpression: "topic_id = :topic_id",
                    FilterExpression: "topic_status = :topic_status AND pre_post_learning = :pre_post_learning",
                    ExpressionAttributeValues: {
                        ":topic_id": chapter_topic_id[0],
                        ":topic_status": "Active",
                        ":pre_post_learning": "Post-Learning"
                    }, 
                    ProjectionExpression: ["topic_id", "topic_title", "pre_post_learning", "topic_description", "topic_concept_id", "display_name"], 
                }
    
                DATABASE_TABLE.queryRecord(docClient, read_params, callback); 

            }else{ 
                console.log("Else");
                chapter_topic_id.forEach((element, index) => { 
                    if(index < chapter_topic_id.length-1){ 
                        FilterExpressionDynamic = FilterExpressionDynamic + "( topic_id = :topic_id"+ index +" AND topic_status = :topic_status  AND pre_post_learning = :pre_post_learning ) OR "
                        ExpressionAttributeValuesDynamic[':topic_id'+ index] = element + '' 
                    } else{
                        FilterExpressionDynamic = FilterExpressionDynamic + "(topic_id = :topic_id"+ index +"  AND topic_status = :topic_status AND pre_post_learning = :pre_post_learning) "
                        ExpressionAttributeValuesDynamic[':topic_id'+ index] = element;
                    }
                });
                ExpressionAttributeValuesDynamic[':topic_status'] = 'Active'
                ExpressionAttributeValuesDynamic[':pre_post_learning'] = 'Post-Learning'
                
                let read_params = {
                    TableName: TABLE_NAMES.upschool_topic_table,
                    FilterExpression: FilterExpressionDynamic,
                    ExpressionAttributeValues: ExpressionAttributeValuesDynamic,
                    ProjectionExpression: ["topic_id", "topic_title", "pre_post_learning", "topic_description", "topic_concept_id", "display_name"], 
                }
    
                DATABASE_TABLE.scanRecord(docClient, read_params, callback);
            }
        }
    });
}
exports.fetchTopicByID = function (request, callback) {

    dynamoDbCon.getDB(function (DBErr, dynamoDBCall) {
        if (DBErr) {
            console.log(constant.messages.TOPIC_DATABASE_ERROR);
            console.log(DBErr);
            callback(500, constant.messages.TOPIC_DATABASE_ERROR)
        } else {
            let docClient = dynamoDBCall;

            let read_params = {
                TableName: TABLE_NAMES.upschool_topic_table,

                KeyConditionExpression: "topic_id = :topic_id",
                ExpressionAttributeValues: {
                    ":topic_id": request.data.topic_id
                }
            }

            DATABASE_TABLE.queryRecord(docClient, read_params, callback);

        }
    });
}
