
import { Client, TablesDB } from "appwrite";

const client = new Client();

client
  .setEndpoint("https://nyc.cloud.appwrite.io/v1")
  .setProject("6b1bf321003cb6c058c9");

export const tablesDB = new TablesDB(client);

export default client;
