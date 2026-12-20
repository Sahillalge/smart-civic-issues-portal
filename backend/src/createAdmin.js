
require("dotenv").config();

const mongoose = require("mongoose");
const User = require("./models/User");

const ADMIN_EMAIL = "sahillalge2005@gmail.com";

async function createAdmin() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected");

        const user = await User.findOne({
            email: ADMIN_EMAIL.trim().toLowerCase()
        });

        if (!user) {
            console.log("User not found:", ADMIN_EMAIL);
            return;
        }

        console.log("User found:", user.email);
        console.log("Previous role:", user.role);

        user.role = "superadmin";

        await user.save();

        const updatedUser = await User.findById(user._id);

        console.log("Updated role:", updatedUser.role);
        console.log("SUPERADMIN ACCESS UPDATED SUCCESSFULLY");

    } catch (error) {
        console.error("Error:", error);
    } finally {
        await mongoose.disconnect();
    }
}

createAdmin();
