import EnvConfig from "../config/env";
import { Reading } from "../reading/reading.types";
import mqtt, {MqttClient} from "mqtt";


export default class Publish {

        private client!: MqttClient;
        private env: EnvConfig;



    private readonly sensorIds: string[] = [
        'SENSOR-001', 'SENSOR-002', 'SENSOR-003', 
        'SENSOR-004', 'SENSOR-005'
    ];

    private readonly sensorTypes: Reading['sensorType'][] = [
        'flow', 'level', 'quality', 'pressure'
    ];
    
    private intervalId: NodeJS.Timeout | null = null;

    constructor() {
        this.env = new EnvConfig();
    }

    public async start(): Promise<void> {
        this.client = mqtt.connect(this.env.mqttHost);

        this.client.on('connect', () => {
            console.log('Publisher connect to MQTT broker');

            this.intervalId = setInterval(() => {
                this.publish();
            }, this.env.publishBreak);

            this.client.on('error', error => {
                console.error('Publisher MQTT error: ', error);
            })
        })

    }

    private publish() {
        let num = this.genRanNum();
        let type = this.sensorTypes[num];
        let id = this.sensorIds[num];

        let value: number;
        let topic: string;
        switch (type) {
            case 'flow':
                value = Number((Math.random() * 100 + 50).toFixed(2)); // 50-150 L/min
                topic = this.env.mqttFlowTopic;
                break;
            case 'level':
                value = Number((Math.random() * 100).toFixed(2)); // 0-100%
                topic = this.env.mqttLevelTopic;
                break;
            case 'quality':
                value = Number((Math.random() * 100).toFixed(2)); // 0-100%
                topic = this.env.mqttQualityTopic;
                break;
            case 'pressure':
                value = Number((Math.random() * 80 + 20).toFixed(2)); // 20-100 PSI
                topic = this.env.mqttPressureTopic;
                break;
            default:
                value = Math.random() * 100;
                topic = this.env.mqttPressureTopic;
        }

        const reading: Reading = {
            sensorId: id,
            sensorType: type,
            value 
        }

        this.client.publish(
            topic,
            JSON.stringify(reading),
            {qos: 1},
            error => {
                if (error) {
                    console.error('Publish error:', error);
                    return;
                }

                console.log('Published:', reading);
            }
        );

    }

    private genRanNum(num: number = 4) : number {
        let val = Math.floor(Math.random() * num);
        return val;
    }
}