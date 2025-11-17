const express = require('express');
const fs = require('fs');
const app = express();
app.use(express.json());
const data = require('./data.json');

// Read data from JSON file
let product = JSON.parse(fs.readFileSync('./src/data.json', 'utf-8'));

// ------------------ ROUTES ------------------

// 1️⃣ GET - Home route
app.get('/', (req, res) => {
    res.send('Welcome to the Product API');
});

// 2️⃣ GET - All products
app.get('/product', (req, res) => {
    res.json(product);
});

// ✨ Function to save current data to file
function saveData() {
    fs.writeFileSync('./src/data.json', JSON.stringify(product, null, 2));
}

// 3️⃣ POST - Add new product
app.post('/addproduct', (req, res) => {
    const newProduct = req.body;

    product.push(newProduct);
    saveData();

    res.send({
        message: 'Product added successfully',
        product: newProduct
    });
});

// 4️⃣ PUT - Replace product
app.put('/update/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = product.findIndex(p => p.id === id);

    if (index !== -1) {
        product[index] = req.body;
        saveData();
        res.send({
            message: 'Product replaced successfully',
            product: product[index]
        });
    } else {
        res.status(404).send({ message: 'Product not found' });
    }
});

// 5️⃣ PATCH - Update partial
app.patch('/patch/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = product.findIndex(p => p.id === id);

    if (index !== -1) {
        product[index] = { ...product[index], ...req.body };
        saveData();
        res.send({
            message: 'Product updated successfully',
            product: product[index]
        });
    } else {
        res.status(404).send({ message: 'Product not found' });
    }
});

// 6️⃣ DELETE - Remove product
app.delete('/delete/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = product.findIndex(p => p.id === id);

    if (index !== -1) {
        const deleted = product.splice(index, 1);
        saveData();
        res.send({
            message: 'Product deleted successfully',
            deleted
        });
    } else {
        res.status(404).send({ message: 'Product not found' });
    }
});

// ------------------ SERVER ------------------
app.listen(3000, () => {
    console.log('✅ Server is running on port 3000');
});
