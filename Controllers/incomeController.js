const db = require("../firebase");

// Get all income
const getIncome = async (req, res) => {
    try {
        const snapshot = await db.collection("income").get();

        const income = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        res.json(income);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Error getting income"
        });
    }
};

// Create new income
const createIncome = async (req, res) => {
    try {
        const income = req.body;

        const docRef = await db.collection("income").add(income);

        res.status(201).json({
            success: true,
            message: "Income created successfully",
            id: docRef.id
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Error creating income"
        });
    }
};

// Update income
const updateIncome = async (req, res) => {
    try {
        const incomeId = req.params.id;
        const updatedIncome = req.body;

        await db.collection("income").doc(incomeId).update(updatedIncome);

        res.json({
            success: true,
            message: `Income with ID ${incomeId} updated successfully`
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Error updating income"
        });
    }
};

// Delete income
const deleteIncome = async (req, res) => {
    try {
        const incomeId = req.params.id;

        await db.collection("income").doc(incomeId).delete();

        res.json({
            success: true,
            message: `Income with ID ${incomeId} deleted successfully`
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Error deleting income"
        });
    }
};

module.exports = {
    getIncome,
    createIncome,
    updateIncome,
    deleteIncome
};