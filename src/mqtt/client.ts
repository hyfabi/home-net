import mqtt from 'mqtt'
import {watch} from "node:fs";
import {config} from "dotenv";

const port = 9001;

const client = mqtt.connect(`mqtt://10.0.0.103:${port}`, {
    clientId: process.env.CLIENT,
}) // Use your broker URL

client.on('connect', console.log);
client.on('disconnect', console.log)
client.on('error', console.log)

client.on('message', (topic, message) => {
    console.warn(topic, message);
})

export default client