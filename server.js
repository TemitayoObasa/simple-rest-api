const express = require("express");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
const userRoutes = require("./Routes/userRoutes");
const expenseRoutes = require("./Routes/expenseRoutes");
const incomeRoutes = require("./Routes/incomeRoutes");

// API description
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to the Simple REST API",
        endpoints: {
            users: "/users",
            expenses: "/expenses",
            income: "/income"
        }
    });
});

// API routes
app.use("/users", userRoutes);
app.use("/expenses", expenseRoutes);
app.use("/income", incomeRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});







// // Import Express and initialize the application
// const express = require('express');
// const app = express();

// // Import the Firestore database connection
// const db = require("./firebase");

// // Parse incoming JSON request bodies
// app.use(express.json());

// // Load environment variables from .env file
// require('dotenv').config();

// const PORT = process.env.PORT || 3000;


// app.get('/', (req, res) => {
//   res.send(`
//     Hello, World! This is a simple Rest API.
    
//     users:
//     GET /users - Get all users
//     POST /users - Create a new user
//     PUT /users/:id - Update a user by ID
//     DELETE /users/:id - Delete a user by ID

//     Expenses:
//     GET /expenses - Get all expenses
//     POST /expenses - Create a new expense
//     PUT /expenses/:id - Update an expense by ID
//     DELETE /expenses/:id - Delete an expense by ID

//     Income:
//     GET /income - Get all income
//     POST /income - Create a new income
//     PUT /income/:id - Update an income by ID
//     DELETE /income/:id - Delete an income by ID
//     `);
// });

// app.get("/users", async (req, res) => {
//     try {
//         // Retrieve all users from the Firestore users collection
//         const snapshot = await db.collection("users").get();

//         const users = snapshot.docs.map(doc => ({
//             id: doc.id,
//             ...doc.data()
//         }));

//         res.json(users);
//     } catch (error) {
//         console.error(error);
//         res.status(500).send("Error getting users");
//     }
// });

// app.get("/expenses", async (req, res) => {
//     try {
//         const snapshot = await db.collection("expenses").get();

//         const expenses = snapshot.docs.map(doc => ({
//             id: doc.id,
//             ...doc.data()
//         }));

//         res.json(expenses);
//     } catch (error) {
//         console.error(error);
//         res.status(500).send("Error getting expenses");
//     }
// });

// app.get("/income", async (req, res) => {
//     try {
//         const snapshot = await db.collection("income").get();

//         const income = snapshot.docs.map(doc => ({
//             id: doc.id,
//             ...doc.data()
//         }));

//         res.json(income);
//     } catch (error) {
//         console.error(error);
//         res.status(500).send("Error getting income");
//     }
// });


// app.post("/users", async (req, res) => {
//     try {
//         // Get the new user data from the request body
//         const user = req.body;

//          // Create a new user document in Firestore
//          const docRef = await db.collection("users").add(user);

//         res.send(`User created with ID: ${docRef.id}`);
//     } catch (error) {
//         console.error(error);
//         res.status(500).send("Error creating user");
//     }
// });

// app.post("/expenses", async (req, res) => {
//     try {
//         const expense = req.body;

//         const docRef = await db.collection("expenses").add(expense);

//         res.send(`Expense created with ID: ${docRef.id}`);
//     } catch (error) {
//         console.error(error);
//         res.status(500).send("Error creating expense");
//     }
// });

// app.post("/income", async (req, res) => {
//     try {
//         const income = req.body;

//         const docRef = await db.collection("income").add(income);

//         res.send(`Income created with ID: ${docRef.id}`);
//     } catch (error) {
//         console.error(error);
//         res.status(500).send("Error creating income");
//     }
// });

// app.put("/users/:id", async(req, res) => {
//     try {
//          // Get the user ID from the URL parameter
//         const userId = req.params.id;
       
//         // Get the updated user information from the request body
//         const updatedUser = req.body;

//         // // Update the existing user document in Firestore
//         // await db.collection("users").doc(userId).update(updatedUser);

//         // Check if the user exists before updating
//         const userRef = db.collection("users").doc(userId);
//         const userDoc = await userRef.get();

//         if (!userDoc.exists) {
//             return res.status(404).send("User not found");
//         }

//         // Update the existing user document in Firestore
//         await userRef.update(updatedUser);

//         res.send(`User with ID ${userId} updated`);
//     } catch (error) {
//         console.error(error);
//         res.status(500).send("Error updating user");
//     }
// });

// app.put("/expenses/:id", async (req, res) => {
//     try {
//         const expenseId = req.params.id;
//         const updatedExpense = req.body;

//         // Check if the expense exists before updating
//         const expenseRef = db.collection("expenses").doc(expenseId);
//         const expenseDoc = await expenseRef.get();

//         if (!expenseDoc.exists) {
//             return res.status(404).send("Expense not found");
//         }

//         await expenseRef.update(updatedExpense);

//         res.send(`Expense with ID ${expenseId} updated`);
//     } catch (error) {
//         console.error(error);
//         res.status(500).send("Error updating expense");
//     }
// });

// app.put("/income/:id", async (req, res) => {
//     try {
//         const incomeId = req.params.id;
//         const updatedIncome = req.body;

//         // Check if the income exists before updating
//         const incomeRef = db.collection("income").doc(incomeId);
//         const incomeDoc = await incomeRef.get();

//         if (!incomeDoc.exists) {
//             return res.status(404).send("Income not found");
//         }

//         await incomeRef.update(updatedIncome);

//         res.send(`Income with ID ${incomeId} updated`);
//     } catch (error) {
//         console.error(error);
//         res.status(500).send("Error updating income");
//     }
// });

// app.delete("/users/:id", async (req, res) => {
//     try {
//         // Get the user ID from the URL parameter
//         const userId = req.params.id;

//         // Check if the user exists before deleting
//         const userRef = db.collection("users").doc(userId);
//         const userDoc = await userRef.get();

//         if (!userDoc.exists) {
//             return res.status(404).send("User not found");
//         }

//         // Delete the user document from Firestore
//         await userRef.delete();

//         res.send(`User with ID ${userId} deleted`);
//     } catch (error) {
//         console.error(error);
//         res.status(500).send("Error deleting user");
//     }
// });

// app.delete("/expenses/:id", async (req, res) => {
//     try {
//         const expenseId = req.params.id;

//         // Check if the expense exists before deleting
//         const expenseRef = db.collection("expenses").doc(expenseId);
//         const expenseDoc = await expenseRef.get();

//         if (!expenseDoc.exists) {
//             return res.status(404).send("Expense not found");
//         }

//         await expenseRef.delete();

//         res.send(`Expense with ID ${expenseId} deleted`);
//     } catch (error) {
//         console.error(error);
//         res.status(500).send("Error deleting expense");
//     }
// });

// app.delete("/income/:id", async (req, res) => {
//     try {
//         const incomeId = req.params.id;

//         // Check if the income exists before deleting
//         const incomeRef = db.collection("income").doc(incomeId);
//         const incomeDoc = await incomeRef.get();

//         if (!incomeDoc.exists) {
//             return res.status(404).send("Income not found");
//         }

//         await incomeRef.delete();

//         res.send(`Income with ID ${incomeId} deleted`);
//     } catch (error) {
//         console.error(error);
//         res.status(500).send("Error deleting income");
//     }
// });


// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });
