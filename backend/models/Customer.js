const mongoose = require("mongoose");

const CustomerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true, unique: true },
    measurements: {
        chest: Number,
        waist: Number,
        hip: Number,
        length: Number
    },
    orders: [
        {
            description: String,
            deliveryDate: Date,
            status: { type: String, enum: ["Pending", "Completed"], default: "Pending" }
        }
    ],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Customer", CustomerSchema);
