const express = require("express");
const router = express.Router();
const Customer = require("../models/Customer");

// CREATE Customer
router.post("/", async (req, res) => {
    try {
        const customer = new Customer(req.body);
        await customer.save();
        res.status(201).json(customer);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// READ Customers (with Search)
router.get("/", async (req, res) => {
    try {
        const { search } = req.query;
        const query = search ? { name: new RegExp(search, "i") } : {};
        const customers = await Customer.find(query);
        res.json(customers);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATE Customer
router.put("/:id", async (req, res) => {
    try {
        const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(customer);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE Customer
router.delete("/:id", async (req, res) => {
    try {
        await Customer.findByIdAndDelete(req.params.id);
        res.json({ message: "Customer deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
