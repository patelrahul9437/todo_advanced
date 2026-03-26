const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
    title: String,
    description: String,
    completed: Boolean,
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    order: Number,
    priority: {
        type: String,
        enum: ["high","medium","low"],
        default: "low"
    },
    expireAt: {
        type: Date,
        default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        index: { expires: 0 }
    }
});

module.exports = mongoose.model("Todo",todoSchema);