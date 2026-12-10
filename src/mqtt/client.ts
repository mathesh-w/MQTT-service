import mqtt, {MqttClient} from "mqtt";
import EnvConfig from "../config/env";
import Database from "../database/connection";
import { Reading } from "../reading/reading.types";

class MqttService {

    private client!: MqttClient;

    constructor(
        private readonly env: EnvConfig,
        private readonly database: Database
    ) {};

    public async connect(): Promise<void> {
        console.log("MQTT HOST:", this.env.mqttHost);
        console.log("MQTT TOPIC:", this.env.mqttTemperatureTopic);


        this.client = mqtt.connect(this.env.mqttHost);

        this.client.on('connect', () => {
            console.log('Connected to MQTT broker');

            this.subscribe();

            // this.publishReading()
        })

        this.client.on('message', (topic, message) => {
            this.handleMessage(topic, message);
        })

        this.client.on('error', error => {
            console.error('MQTT error: ', error);
        })
    }

    public getClient() : MqttClient {
        return this.client;
    }

    private subscribe(): void {

        const topics = [
            this.env.mqttFlowTopic,
            this.env.mqttLevelTopic,
            this.env.mqttQualityTopic,
            this.env.mqttPressureTopic
        ];

        this.client.subscribe(topics,{qos: 1}, error => {
            if (error) {
                console.error('Subscribe error: ', error);
                return;
            }

            console.log(`Subscribed to ${topics}`);
        })
    }

    private async handleMessage(topic: string, message: Buffer) {
        const rawMessage = message.toString();

        console.log('Topic: ', topic);
        console.log('RAW: ', rawMessage);

        try {
            const body: Reading = JSON.parse(rawMessage);

            console.log('Sensor ID: ', body.sensorId);
            console.log('Sensor type: ', body.sensorType);

            if (!this.isValidReading(body)) {
                console.log('Invalid reading payload: ', body);
                return;
            }

            await this.saveReading(body);
        } catch (err) {
            console.error('Error: ', err);
            console.error('Invaild JSON: ', rawMessage);
        }
    }

    private async saveReading(body: Reading): Promise<void> {
        const db = this.database.getDatabase();

        await db.collection('readings').insertOne({
            sensorId: body.sensorId,
            sensorType: body.sensorType,
            value: body.value,
            timestamp: new Date(),
        });

        console.log('Reading saved');
        console.log("\n");
    }

    private isValidReading(body: Reading): boolean {
        return (
            typeof body === 'object' &&
            body !== null &&
            typeof body.sensorId === 'string' &&
            body.sensorId.trim().length > 0 &&
            typeof body.sensorType === 'string' &&
            ['flow', 'level', 'quality', 'pressure'].includes(body.sensorType) &&
            typeof body.value === 'number' &&
            Number.isFinite(body.value)
        );
    }


    public publishReading(): void {
        const message: Partial<Reading> = {
            sensorId: 'sensor-001',
            sensorType: 'flow',
            value: 28.5
        };

        this.client.publish(
            this.env.mqttTemperatureTopic,
            JSON.stringify(message),
            {qos: 1},
            error => {
                if (error) {
                    console.log('Publish error: ', error);
                    return;
                };

                console.log('Reading published: ', message);
            }
        );
    }
}

export default MqttService;