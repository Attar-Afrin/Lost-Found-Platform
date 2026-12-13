
const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
    {
        itemName: {
            type: String,
            required: true
        },

        itemType: {
            type: String,
            enum: ["Lost", "Found"],
            required: true
        },

        category: {
            type: String,
            required: true
        },

        description: {
            type: String,
            required: true
        },

        location: {
            type: String,
            required: true
        },

        date: {
            type: Date,
            required: true
        },

        imageUrl: {
            type: String,
            default: ""
        },

        status: {
            type: String,
            enum: ["Available", "Returned"],
            default: "Available"
        }
    },
    { timestamps: true }
);

const Item = mongoose.model("Item", itemSchema);

module.exports = Item;
