import { MongoClient } from "mongodb";
import EnvConfig from "../config/env";
import { up } from "./migrations/001_creating_reading";

class Migration {

    private readonly client: MongoClient;

    constructor(private readonly env: EnvConfig) {
        this.client  = new MongoClient(this.env.mongoUri);
    }

    public async run(): Promise<void> {
        try {
            await this.client.connect();
            console.log('Connected to MongoDB');
            const db = this.client.db(this.env.mongoDatabase);
            await up(db);
        } catch(err) {
            console.log('Migration error: ', err);
        } finally {
            await this.client.close();
            console.log('MongoDB connection closed');
        }
    }
}

const env = new EnvConfig();
const migration = new Migration(env);

migration.run();