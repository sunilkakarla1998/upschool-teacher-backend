exports.messages = {
    USER_DATA_DATABASE_ERROR: "User Data Database Error",
    USER_EMAIL_DOESNOT_EXISTS: "User Email Doesn't Exist",
    DATABASE_ERROR: "DB Error",
    USER_DOESNOT_EXISTS : "User Doesn't Exist",
    TEACHER_DOESNOT_EXISTS : "Teacher Doesn't Exist",
    CLASS_SECTION_SUBJECT_COMBO_DOESNT_EXIST : "No Comination of this Class, Section, Subject Exists for the Teacher",
    INVALID_PASSWORD: "Invalid Password",
    FIRST_LOGIN: "Password doesn't exist, please login with OTP or create a password!",
    INVALID_TOKEN: "Invalid Token",
    ERROR_UPLOADING_FILES_TO_S3: "Error Uploading Files to S3",
    USER_LOGIN_DATABASE_ERROR: "User Login Database Error",
    CLIENT_NAME_ALREADY_EXISTS: "Client Name Already Exist",    
    NO_DATA : "No Data",
    INVALID_DATA: "Invalid Data",
    PASSWORD_MISSMATCH : "Password Missmatch",
    INCORRECT_OLDPASSWORD : "Invalid Current Password!",

    // School : 
    SCHOOL_NAME_ALREADY_EXIST: "School Name Already Exist",
    SCHOOL_IS_ACTIVE : "Unable to delete the school as subscription status is active!",
    SCHOOL_IS_INACTIVE : "School is not active",
    INVALID_REQUEST_FORMAT : "Invaid Request Format",
    ERROR: "Error", 
    
    SCHOOL_DOESNT_HAVE_PREQUIZ_CONFIG : "School doesn't have pre learning quiz configurations!",

    // DigiCard : 
    DIGICARD_DATABASE_ERROR: "DigiCard Database Error",
    INVALID_DIGICARD_TITLE: "Invalid Digicard Title",
    INVALID_DIGICARD_IMAGE: "Invalid Digicard Image",
    NO_DIGICARD_TO_DELETE: "No DigitCard is Selected to Delete",
    DIGICARD_NAME_ALREADY_EXISTS: "Digicard Name Already Exists",
    INVALID_DIGICARD: "No Digicard on this ID / Invalid DIgicard",
    UNABLE_TO_DELETE_THE_DIGICARD: "Unable to delete the digi card as it is mapped with the concept blocks: **REPLACE**",
    DIGICARD_UNLOCK_MANDATORY : "Please, unlock Digicard to generate Quiz!",
    PRE_DIGICARDS_UNLOCKED: "Pre Learning Digicards Unlocked", 
    POST_DIGICARDS_UNLOCKED: "Post Learning Digicards Unlocked",
    DIGICARD_UNLOCK_MANDATORY : "Unlocking digicard is mandatory!",
    DIGICARD_UNLOCKED_ALREADY : "Digicard has been unlocked already!",
    UNABLE_TO_UNLOCK_DIGICARD: "Unable to unlock Digicards for **REPLACE** as it is unlocked",
    UNABLE_TO_UNLOCK_DIGICARDS: "Unable to unlock Digicards for **REPLACE** as they are unlocked",

    // Quiz : 
    PRE_QUIZ_ALREADY_GENERATED : "Quiz has been generated already!",

    // Topic : 
    TOPIC_DATABASE_ERROR: "Topic Database Error",
    INVALID_TOPIC_TITLE: "Invalid Standard Title",
    TOPIC_COMBO_DOESNT_EXISTS: "No Comination of this Class, Section, Subject, Chapter, Topic Exists for the Teacher",
    NO_TOPIC_TO_DELETE: "No Topic is Selected to Delete",
    TOPIC_NAME_ALREADY_EXISTS: "Topic Name Already Exists",
    UNABLE_TO_DELETE_THE_TOPIC: "Unable to delete the topic as it is mapped with the chapters: **REPLACE**",
    NO_ACTIVE_TOPICS : "Topics are inactive!",

    // Chapter :
    CHAPTER_DATABASE_ERROR: "Chapter Database Error",
    CHAPTER_COMBO_DOESNT_EXISTS: "No Comination of this Class, Section, Subject and Chapter Exists for the Teacher", 
    INVALID_CHAPTER_TITLE: "Invalid Standard Title",
    NO_CHAPTER_TO_DELETE: "No Chapter is Selected to Delete",
    NO_CHAPTER_TO_UNLOCK: "No Chapter is Selected to Delete",
    CHAPTER_NAME_ALREADY_EXISTS: "Chapter Name Already Exists",
    UNABLE_TO_DELETE_THE_CHAPTER: "Unable to delete the chapter as it is mapped with the units: **REPLACE**",
    INVALID_REQUEST: "Invalid Request",

    // Unit :
    UNIT_DATABASE_ERROR: "Unit Database Error",
    INVALID_UNIT_TITLE: "Invalid Standard Title",
    NO_UNIT_TO_DELETE: "No Unit is Selected to Delete",
    UNIT_NAME_ALREADY_EXISTS: "Unit Name Already Exists",
    UNABLE_TO_DELETE_THE_UNIT: "Unable to delete the unit as it is mapped with the subjects: **REPLACE**",
    

    STANDARD_DATABASE_ERROR: "Standard Database Error",
    INVALID_STANDARD_TITLE: "Invalid Standard Title",
    NO_STANDARD_TO_DELETE: "No Standard is Selected to Delete",
    STANDARD_NAME_ALREADY_EXISTS: "Standard Name Already Exists",

    // Users :
    PHONE_NO_ALREADY_EXIST: "Phone No Already Exist",
    EMAIL_ID_ALREADY_EXIST : "Email Id Already Exist",
    INVALID_USER_ROLE: "Invalid User Role",
    PHONE_NO_ALREADY_IN_USE: "Phone Number Already In Use",
    EMAIL_ALREADY_IN_USE: "Email Id Already In Use",
    PARENT_DOESNT_EXIST: "Parent Doesn't Exist For This Phone Number",   

    // Concept : 
    CONCEPT_TITLE_ALREADY_EXIST: "Concept Title Already Exist!",
    UNABLE_TO_DELETE_THE_CONCEPT: "Unable to delete the concept as it is mapped with the topics: **REPLACE**",

    // Subject : 
    SUBJECT_TITLE_ALREADY_EXIST: "Subject Title Already Exist!",
    UNABLE_TO_DELETE_THE_SUBJECT: "Unable to delete the subject as it is mapped with the classes: **REPLACE**",

    // Class : 
    CLASS_NAME_ALREADY_EXIST: "Class Name Already Exist!",
    UNABLE_TO_DELETE_THE_CLASS: "Unable to delete the class as it is subscribed with a client class!",

    Reference_Number_Database_Error: "Reference Number Database Error",

    // Teacher : 
    TEACHER_TO_CLASS_NOT_ALLOCATED: "Teacher is not allocated to any Class",
    TEACHER_NOT_ALLOCATED_TO_SECTION: "Teacher is not allocated to Sections in this Class",
    SUBJECT_ISNOT_ALLOCATE_TO_TEACHER: "Subject is not allocated to the teacher!",
    NO_SUBJECTS_FOR_TEACHER: "No Subjects allocated for Teacher", 
    INVALID_TEACHER: "Invalid Teacher Input",
    TEACHER_ACTIVITY_ERROR: "Error in Unlocking Digicards",
}

exports.constValues = {
    common_id: "61692656"
}

exports.mailSubject = {
    otpForLogin: "OTP for Login",
    otpForResettingPassword: "OTP for Creating/Resetting Password",
    otpForCreatingPassword: "OTP for Creating Password"
}

exports.unlockChapterValues = {
    automatedUnlock: "Automated",
    customizedUnlock: "Customised",
    chapterLevel: "Chapter",
    topicLevel: "Topic",
    expressQuiz: "Express",
    manualQuiz: "Manual",
}

exports.prePostConstans = {
    preLearning: "pre_learning",
    postLearning: "post_learning",
    onlineMode: "online",
    offlineMode: "offline",
    automatedType: "automated",
    expressType: "express",
    manualType: "manual",
    randomOrder: "randomOrder",
    randomQuestion: "randomQuestions",
    preLearningVal: "preLearning",
    postLearningVal: "postLearning"
}

