module.exports = {
    async up(db) {

        await db.runCommand({
            collMod: "readings",

            validator: {
                $jsonSchema: {
                    bsonType: "object",

                    required: [
                        "sensorId",
                        "sensorType",
                        "value",
                        "timestamp"
                    ],

                    properties: {

                        sensorId: {
                            bsonType: "string"
                        },

                        sensorType: {
                            enum: [
                                "flow",
                                "level",
                                "quality",
                                "pressure"
                            ]
                        },

                        value: {
                            bsonType: [
                                "double",
                                "int",
                                "long",
                                "decimal"
                            ]
                        },

                        timestamp: {
                            bsonType: "date"
                        }
                    }
                }
            }
        });

        console.log("Added pressure sensor type");
    }
};