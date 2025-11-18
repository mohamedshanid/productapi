A simple Node.js + Express API created for the Yenepoya Backend Web Development Assignment.
It includes three product-related API endpoints and a frontend HTML page that displays product data using the fetch API.

1. Project Description

This project provides a basic Product Catalog system using Node.js and Express.
The API serves product details, categories, and in-stock items. The frontend page displays all products fetched from the API.

Technologies Used

Node.js

Express.js

HTML

CSS

JavaScript

Git & GitHub

2. Project Structure

product-catalog-api/
│── server.js
│── package.json
│── README.md
│── .gitignore
│
└── public/
  └── index.html

3. API Documentation
GET /products

Description: Returns a list of all products.
Method: GET
Sample Response:
[
{
"id": 1,
"name": "Laptop",
"category": "Electronics",
"price": 45000,
"inStock": true
}
]

GET /products/categories

Description: Returns all unique product categories.
Method: GET
Sample Response:
{
"categories": ["Electronics", "Accessories", "Furniture"]
}

GET /products/instock

Description: Returns products that are currently in stock.
Method: GET
Sample Response:
[
{
"id": 2,
"name": "Smartphone",
"category": "Electronics",
"price": 25000,
"inStock": true
}
]

4. Installation & Setup Instructions

1. Clone the repository
git clone <your-repository-link>

2. Open the project folder
cd product-catalog-api

3. Install dependencies
npm install

4. Run the server
npm start

5. Access API

All Products → http://localhost:3000/products

Categories → http://localhost:3000/products/categories

In-Stock Products → http://localhost:3000/products/instock

6. Access Frontend
http://localhost:3000

5. GitHub Repository Link

Add your repository link here:
https://github.com/
<your-username>/product-catalog-api

6. Author Information

Author:mohamed shanid p
Yenepoya University – Backend Web Developmentgit remote add origin https://github.com/mohamedshanid/productapi.git
