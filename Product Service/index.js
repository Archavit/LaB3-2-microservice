const express = require('express');
const core = require('cors');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(core());
app.use(morgan('dev'));
app.use(express.json());

// Sample data
let products = [
    { id: 1, name: 'Laptop', price: 999.9, quantity: 10 },
    { id: 2, name: 'Mouse', price: 29.99, quantity: 25 },
    { id: 3, name: 'Keyboard', price: 49.99, quantity: 15 },
];

// Routes
// app.get("health", (req, res) => {
//     res.status(200).send("User service is healthy");
// });

// Check status route
app.get('/health', (req, res) => res.json({ status: 'Product service is healthy' }));

// Get all products
app.get('/products', (req, res) => res.json(products));

// Get product by ID
app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ message: 'Product not found' });
    }
});

// Create new product
app.post('/products', (req, res) => {
    const newProduct = req.body;
    newProduct.id = products.length ? products[products.length - 1].id + 1 : 1;
    products.push(newProduct);
    res.status(201).json(newProduct);
});

// Update product by ID
app.put('/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex !== -1) {
        products[productIndex] = { id: productId, ...req.body };
        res.json(products[productIndex]);
    } else {
        res.status(404).json('Product not found');
    }
});

// Delete product by ID
app.delete('/products/:id', (req, res) => {
    const productId = parseInt(req.params.id); 
    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex !== -1) {
        products.splice(productIndex, 1);    
        res.json('Product deleted');
    } else {
        res.status(404).json('Product not found');
    }   
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});