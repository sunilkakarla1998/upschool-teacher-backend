const dynamoDbCon = require('../awsConfig');
const { TABLE_NAMES } = require('../constants/tables');
const indexName = require('../constants/indexes');
const { DATABASE_TABLE } = require('./baseRepository');
const { successResponse } = require('./baseRepository');
const helper = require('../helper/helper');
const constant = require('../constants/constant');

exports.fetchChapterData = function (request, callback) {

    dynamoDbCon.getDB(function (DBErr, dynamoDBCall) {
        if (DBErr) {
            console.log("Class Data Database Error");
            console.log(DBErr);
            callback(500, constant.messages.DATABASE_ERROR);
        } else {
            let docClient = dynamoDBCall;
            let FilterExpressionDynamic = "";
            let ExpressionAttributeValuesDynamic = {}; 
            console.log("fetchChapterData request : ", request);
            let unit_chapter_id = request.unit_chapter_id;
            console.log("unit_chapter_id : ", unit_chapter_id);
            if(unit_chapter_id.length === 1){
                let read_params = {
                    TableName: TABLE_NAMES.upschool_chapter_table,
                    KeyConditionExpression: "chapter_id = :chapter_id",
                    ExpressionAttributeValues: { 
                        ":chapter_id": unit_chapter_id[0]
                    },
                    ProjectionExpression: ["chapter_id", "chapter_title", "chapter_status", "chapter_updated_ts"],
                }
    
                DATABASE_TABLE.queryRecord(docClient, read_params, callback);

            }else{
                console.log(" Chapter Else");
                unit_chapter_id.forEach((element, index) => { 
                    console.log("element : ", element);

                    if(index < unit_chapter_id.length-1){ 
                        FilterExpressionDynamic = FilterExpressionDynamic + "chapter_id = :chapter_id"+ index +" OR "
                        ExpressionAttributeValuesDynamic[':chapter_id'+ index] = element
                    } else{
                        FilterExpressionDynamic = FilterExpressionDynamic + "chapter_id = :chapter_id"+ index
                        ExpressionAttributeValuesDynamic[':chapter_id'+ index] = element;
                    }
                });

                let read_params = {
                    TableName: TABLE_NAMES.upschool_chapter_table,
                    FilterExpression: FilterExpressionDynamic,
                    ExpressionAttributeValues: ExpressionAttributeValuesDynamic,
                    ProjectionExpression: ["chapter_id", "chapter_title", "chapter_status", "chapter_updated_ts"],
                }
    
                DATABASE_TABLE.scanRecord(docClient, read_params, callback);

            }

        }
    });
}
