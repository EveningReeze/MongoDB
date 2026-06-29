import { MongoClient } from "mongodb";
import fs from "fs";

const uri = "mongodb://admin:mongo-isit-password01@192.168.1.55:27017/";

export const client = new MongoClient(uri);
const db = client.db("CmpWrld");
export default db;
