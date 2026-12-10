import dotenv from "dotenv";

dotenv.config();

class EnvConfig {

    public get mongoUri(): string {
        return process.env.MONGO_URI!;
    }

    public get mongoDatabase(): string {
        return process.env.MONGO_DATABASE!;
    }

    public get mqttHost(): string {
        return process.env.MQTT_HOST!;
    }

    public get mqttTemperatureTopic(): string {
        return process.env.MQTT_TEMPERATURE_TOPIC!;
    }

    public get mqttFlowTopic(): string {
        return process.env.MQTT_FLOW_TOPIC!;
    }

    public get mqttPressureTopic(): string {
        return process.env.MQTT_PRESSURE_TOPIC!;
    }

    public get mqttLevelTopic(): string {
        return process.env.MQTT_LEVEL_TOPIC!;
    }

    public get mqttQualityTopic(): string {
        return process.env.MQTT_QUALITY_TOPIC!;
    }

    public get publishBreak(): number {
        return Number(process.env.PUBLISH_BREAK ?? 2000);
    }
}

export default EnvConfig;