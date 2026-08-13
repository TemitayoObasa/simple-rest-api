// const KEY = require ("./serviceAccountKey.json");
// const admin = require('firebase-admin');
// require('dotenv').config();


const admin = require("firebase-admin");
require("dotenv").config();

const { cert } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

let credential;

// Use the Base64 environment variable when deployed to Vercel
if (process.env.FIREBASE_SERVICE_ACCOUNT_BASE64) {
    const decoded = Buffer.from(
        process.env.FIREBASE_SERVICE_ACCOUNT_BASE64,
        "base64"
    ).toString("utf8");

    try {
        // If the environment variable contains the full service account JSON
        credential = cert(JSON.parse(decoded));
    } catch {
        // If it contains only the Base64 private key
        const privateKey = decoded.replace(/\\n/g, "\n");

        credential = cert({
            projectId: process.env.FIREBASE_PROJECT_ID,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
            privateKey: privateKey
        });
    }
} else {
    // Use the local service account file during local development
    credential = cert(require("./serviceAccountKey.json"));
}

admin.initializeApp({
    credential
});

const db = getFirestore();

module.exports = db;