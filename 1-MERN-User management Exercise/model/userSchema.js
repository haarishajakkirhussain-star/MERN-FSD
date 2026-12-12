
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    age: {
        type: Number,
        required: true
    },

    role: {
        type: String,
        required: true,
        enum: ["USER", "ADMIN"]
    }
});

const User = mongoose.model("User", userSchema);

module.exports = User;
x