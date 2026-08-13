const db = require("../firebase");

// Get all expenses
const getExpenses = async (req, res) => {
    try {
        const snapshot = await db.collection("expenses").get();

        const expenses = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        res.json(expenses);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Error getting expenses"
        });
    }
};

// Create a new expense
const createExpense = async (req, res) => {
    try {
        const expense = req.body;

        const docRef = await db.collection("expenses").add(expense);

        res.status(201).json({
            success: true,
            message: "Expense created successfully",
            id: docRef.id
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Error creating expense"
        });
    }
};

// Update an expense
const updateExpense = async (req, res) => {
    try {
        const expenseId = req.params.id;
        const updatedExpense = req.body;

        await db.collection("expenses").doc(expenseId).update(updatedExpense);

        res.json({
            success: true,
            message: `Expense with ID ${expenseId} updated successfully`
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Error updating expense"
        });
    }
};

// Delete an expense
const deleteExpense = async (req, res) => {
    try {
        const expenseId = req.params.id;

        await db.collection("expenses").doc(expenseId).delete();

        res.json({
            success: true,
            message: `Expense with ID ${expenseId} deleted successfully`
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Error deleting expense"
        });
    }
};

module.exports = {
    getExpenses,
    createExpense,
    updateExpense,
    deleteExpense
};