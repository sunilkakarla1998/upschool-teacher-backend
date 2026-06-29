const dynamoDbCon = require('../awsConfig');
const { TABLE_NAMES } = require('../constants/tables');
const indexName = require('../constants/indexes');
const { DATABASE_TABLE } = require('./baseRepository');
const helper = require('../helper/helper');
const constant = require('../constants/constant');

exports.fetchUnitData = function (request, callback) {

    dynamoDbCon.getDB(function (DBErr, dynamoDBCall) {
        if (DBErr) {
            console.log("Class Data Database Error");
            console.log(DBErr);
            callback(500, constant.messages.DATABASE_ERROR);
        } else {
            let docClient = dynamoDBCall;
            let FilterExpressionDynamic = "";
            let ExpressionAttributeValuesDynamic = {};
            console.log("fetchUnitData request : ", request);
            let subject_unit_id = request.subject_unit_id;
            console.log("subject_unit_id : ", subject_unit_id);
            if(subject_unit_id.length === 1){
                let read_params = {
                    TableName: TABLE_NAMES.upschool_unit_table,
                    KeyConditionExpression: "unit_id = :unit_id",
                    ExpressionAttributeValues: {
                        ":unit_id": subject_unit_id[0]
                    },
                    ProjectionExpression: ["unit_id", "unit_chapter_id", "unit_status", "unit_title", "unit_updated_ts"],
                }
    
                DATABASE_TABLE.queryRecord(docClient, read_params, callback);

            }else{
                subject_unit_id.forEach((element, index) => { 
                    if(index < subject_unit_id.length-1){ 
                        FilterExpressionDynamic = FilterExpressionDynamic + "unit_id = :unit_id"+ index +" OR "
                        ExpressionAttributeValuesDynamic[':unit_id'+ index] = element + '' 
                    } else{
                        FilterExpressionDynamic = FilterExpressionDynamic + "unit_id = :unit_id"+ index +""
                        ExpressionAttributeValuesDynamic[':unit_id'+ index] = element;
                    }
                });
                // FilterExpressionDynamic += "unit_status = :unit_status"; 
                // ExpressionAttributeValuesDynamic[":unit_status"] = "Active"; 
                
                let read_params = {
                    TableName: TABLE_NAMES.upschool_unit_table,
                    FilterExpression: FilterExpressionDynamic,
                    ExpressionAttributeValues: ExpressionAttributeValuesDynamic,
                    ProjectionExpression: ["unit_id", "unit_chapter_id", "unit_status", "unit_title", "unit_updated_ts"],
                }
    
                DATABASE_TABLE.scanRecord(docClient, read_params, callback);

            }

        }
    });
}
exports.getSubjetById = function (request, callback) {

    dynamoDbCon.getDB(function (DBErr, dynamoDBCall) {
        if (DBErr) {
            console.log("Subject Database Error");
            console.log(DBErr);
            callback(500, constant.messages.DATABASE_ERROR);
        } else {

            let docClient = dynamoDBCall;

            let read_params = {
                TableName: TABLE_NAMES.upschool_subject_table,
                KeyConditionExpression: "subject_id = :subject_id",
                ExpressionAttributeValues: {
                    ":subject_id": request.data.subject_id
                }
            }

            DATABASE_TABLE.queryRecord(docClient, read_params, callback);
        }
    });
}