const KEY = require ("./serviceAccountKey.json");
const admin = require('firebase-admin');
require('dotenv').config();

const { cert } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

// const privateKey = process.env.FIREBASE_PRIVATE_KEY
//   ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
//   : undefined;

// const app = admin.initializeApp({
//     credential: cert({
//         projectId: process.env.FIREBASE_PROJECT_ID,
//         clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
//         privateKey: KEY
//     })
// });

const app = admin.initializeApp({
    credential: cert(KEY)
});

const db = getFirestore();

module.exports = db;