// import { initializeApp } from "firebase-admin/app";
import express from "express";
import { getFirestore } from "firebase-admin/firestore";
import { Request, Response } from "express";
import admin from "firebase-admin";
import bodyParser from "body-parser";


const serviceAccount = require("../testproject-471111-firebase-adminsdk-fbsvc-fbc61bbf75.json");

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

const app = express();
const main = express();

main.use(bodyParser.json());
main.use(bodyParser.urlencoded({ extended: true }));

main.use("/api", app);

app.get("/items", async (req: Request, res: Response) => {
    console.log("GET ENDPOINT HIT!");
    res.set("Access-Control-Allow-Origin", "*");
    res.set("Access-Control-Allow-Headers", "Content-Type");

    //CORS preflight request
    if (req.method === "OPTIONS") {
        res.status(204).send("");
        return;
    }


    try {
        const { name, description } = req.body;
        if (name === undefined) {
            res.status(400).json({ error: "the item doesn't have a name" })
            return;
        }
        if (description === undefined) {
            res.status(400).json({ error: "the item doesn't have description" })
            return;
        }
        const snapshot = await getFirestore().collection('items').get();
        const items: any[] = [];
        snapshot.forEach(doc => {
            items.push({ id: doc.id, ...doc.data() });
        });
        res.status(200).json(items);

    } catch (error: any) {
        res.status(500).json({ error: error.message || "Internal Server Error" });
    }
});

app.post("/items", async (req: Request, res: Response) => {
    console.log("POST ENDPOINT HIT!");
    res.set("Access-Control-Allow-Origin", "*");
    res.set("Access-Control-Allow-Headers", "Content-Type");

    //CORS preflight request
    if (req.method === "OPTIONS") {
        res.status(204).send("");
        return;
    }

    try {
        const { name, description } = req.body;
        const docRef = await getFirestore().collection('items').add({
            name,
            description,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
        });
        res.status(201).json({ id: docRef.id, name, description });

    } catch (error: any) {
        res.status(500).json({ error: error.message || "Internal Server Error" });
    }
});

main.listen(3001, () => { console.log("Hello!") });