const db = require("../firebase");

// Get all users
const getUsers = async (req, res) => {
    try {
        const snapshot = await db.collection("users").get();

        const users = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Error getting users"
        });
    }
};

// Create a new user
const createUser = async (req, res) => {
    try {
        const user = req.body;

        const docRef = await db.collection("users").add(user);

        res.status(201).json({
            success: true,
            message: "User created successfully",
            id: docRef.id
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Error creating user"
        });
    }
};

// Update a user
const updateUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const updatedUser = req.body;

        await db.collection("users").doc(userId).update(updatedUser);

        res.json({
            success: true,
            message: `User with ID ${userId} updated successfully`
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Error updating user"
        });
    }
};

// Delete a user
const deleteUser = async (req, res) => {
    try {
        const userId = req.params.id;

        await db.collection("users").doc(userId).delete();

        res.json({
            success: true,
            message: `User with ID ${userId} deleted successfully`
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Error deleting user"
        });
    }
};

module.exports = {
    getUsers,
    createUser,
    updateUser,
    deleteUser
};