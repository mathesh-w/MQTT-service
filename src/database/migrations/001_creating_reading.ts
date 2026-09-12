import { Db } from "mongodb";

export async function up(db: Db): Promise<void> {

    await db.createCollection('readings', {
            validator: {
                $jsonSchema: {
                    bsonType: 'object',

                    required: [
                        'sensorId',
                        'sensorType',
                        'value',
                        'timestamp'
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
            },

            validationLevel: 'strict',
            validationAction: 'error'
    });

    console.log('Created readings collection');
    
}    
