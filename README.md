# Lab05_1 - CRUD Supplier & Product (MVC + EJS + MongoDB)

## 📖 Giới thiệu
Project này xây dựng ứng dụng web quản lý **Nhà cung cấp (Supplier)** và **Sản phẩm (Product)** theo mô hình **MVC** với **Express.js**, **MongoDB (Mongoose)** và **EJS view engine**.  
Ứng dụng hỗ trợ các chức năng CRUD cơ bản (Create, Read, Update, Delete).

---

## 📂 Cấu trúc thư mục
lab05_1/
│── app.js # File chính chạy ứng dụng
│── package.json # Khai báo môi trường và dependencies
│── .gitignore # Bỏ qua node_modules, .env, log
│── /models # Định nghĩa Mongoose Schema
│ ├── Supplier.js
│ └── Product.js
│── /controllers # Xử lý logic CRUD
│ ├── supplierController.js
│ └── productController.js
│── /routes # Khai báo route cho Supplier & Product
│ ├── supplierRoutes.js
│ └── productRoutes.js
│── /views # Giao diện EJS
│ ├── index.ejs
│ ├── /suppliers
│ │ ├── index.ejs
│ │ ├── new.ejs
│ │ └── edit.ejs
│ └── /products
│ ├── index.ejs
│ ├── new.ejs
│ └── edit.ejs
│── /public # CSS, JS, file tĩnh
│ └── css/style.css
│── seed.js # Script tạo dữ liệu mẫu
│── .env # Thông tin cấu hình (không push GitHub)
