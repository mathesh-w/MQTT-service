module.exports = {
    async up(db) {

        await db
            .collection("readings")
            .createIndex({
                sensorId: 1,
                timestamp: -1
            });

        console.log("Created readings index");
    }
};