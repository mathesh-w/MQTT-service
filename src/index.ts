import EnvConfig from "./config/env";
import Database from "./database/connection";
import MqttService from "./mqtt/client";

class Application {

    private readonly env: EnvConfig;
    private readonly database: Database;
    private readonly mqtt: MqttService;

    constructor() {
        this.env = new EnvConfig();
        this.database = new Database(this.env);
        this.mqtt = new MqttService(this.env, this.database);
    }

    public async start(): Promise<void> {
        await this.database.connect();
        await this.mqtt.connect();

        console.log('MQTT service started');
    }   

}

const app = new Application();
app.start();