const mongoose = require('mongoose');
require('dotenv').config();

const Supplier = require('./models/supplier');
const Product = require('./models/product');

async function seed() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ Connected to MongoDB");

        // Xóa dữ liệu cũ
        await Supplier.deleteMany({});
        await Product.deleteMany({});

        // Tạo Supplier mẫu
        const suppliers = await Supplier.insertMany([
            { name: "FPT Trading", address: "Hà Nội", phone: "0123456789" },
            { name: "Viettel Supply", address: "TP.HCM", phone: "0987654321" },
            { name: "VNPT Provider", address: "Đà Nẵng", phone: "0911222333" }
        ]);

        console.log("✅ Seeded suppliers");

        // Tạo Product mẫu (liên kết với supplierId)
        await Product.insertMany([
            { name: "Laptop Dell", price: 1500, supplierId: suppliers[0]._id },
            { name: "iPhone 15", price: 1200, supplierId: suppliers[1]._id },
            { name: "Router Wifi 6", price: 200, supplierId: suppliers[2]._id },
        ]);

        console.log("✅ Seeded products");

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

seed();