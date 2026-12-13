
const express = require("express");
const router = express.Router();

const Item = require("../models/Item");

// API to add a new lost or found item
router.post("/", async (req, res) => {
    try {
        const newItem = new Item(req.body);

        const savedItem = await newItem.save();

        res.status(201).json({
            message: "Item added successfully!",
            item: savedItem
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add item",
            error: error.message
        });
    }
});

// API to get a single item by ID
router.get("/:id", async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        res.status(200).json({
            message: "Item fetched successfully!",
            item: item
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch item",
            error: error.message
        });
    }
});

// API to get a single item by ID

// API to get a single item by ID

// API to update an existing item
router.put("/:id", async (req, res) => {
    try {
        const updatedItem = await Item.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedItem) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        res.status(200).json({
            message: "Item updated successfully!",
            item: updatedItem
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update item",
            error: error.message
        });
    }
});


// API to delete an item
router.delete("/:id", async (req, res) => {
    try {
        const deletedItem = await Item.findByIdAndDelete(req.params.id);

        if (!deletedItem) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        res.status(200).json({
            message: "Item deleted successfully!",
            item: deletedItem
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete item",
            error: error.message
        });
    }
});
// API to get all items
router.get("/", async (req, res) => {
    try {
        const items = await Item.find().sort({ createdAt: -1 });

        res.status(200).json({
            message: "Items fetched successfully!",
            count: items.length,
            items: items
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch items",
            error: error.message
        });
    }
});
module.exports = router;
