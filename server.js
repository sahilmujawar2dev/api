const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());

// In-memory database with salary and age
let items = [
    { id: 1, name: 'Item 1', age: 25, salary: 50000 },
    { id: 2, name: 'Item 2', age: 30, salary: 60000 }
];

// Routes

// GET all items
app.get('/api/items', (req, res) => {
    res.json(items);
});

// GET a single item
app.get('/api/items/:id', (req, res) => {
    const item = items.find(i => i.id === parseInt(req.params.id));
    if (!item) return res.status(404).send('Item not found');
    res.json(item);
});

// POST (create) a new item
app.post('/api/items/create', (req, res) => {
    if (!req.body.name || !req.body.age || !req.body.salary) {
        return res.status(400).send('Name, age, and salary are required');
    }
    
    const item = {
        id: items.length + 1,
        name: req.body.name,
        age: parseInt(req.body.age),
        salary: parseFloat(req.body.salary)
    };
    
    items.push(item);
    res.status(201).json(item);
});

// PUT (update) an existing item
app.put('/api/items/:id', (req, res) => {
    const item = items.find(i => i.id === parseInt(req.params.id));
    if (!item) return res.status(404).send('Item not found');
    
    if (req.body.name) item.name = req.body.name;
    if (req.body.age) item.age = parseInt(req.body.age);
    if (req.body.salary) item.salary = parseFloat(req.body.salary);
    
    res.json(item);
});

// DELETE an item
app.delete('/api/items/:id', (req, res) => {
    const itemIndex = items.findIndex(i => i.id === parseInt(req.params.id));
    if (itemIndex === -1) return res.status(404).send('Item not found');
    
    const deletedItem = items.splice(itemIndex, 1);
    res.json(deletedItem);
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


// const express = require('express');
// const bodyParser = require('body-parser');

// const app = express();
// const PORT = process.env.PORT || 3000;

// // Middleware
// app.use(bodyParser.json());

// // In-memory database
// let items = [
//      { id: 1, name: 'Item 1',salary:"200000",age:"34" },
//     { id: 2, name: 'Item 2',salary:"200000",age:"31" }
// ];

// // Routes

// // GET all items
// app.get('/api/items', (req, res) => {
//     res.json(items);
// });

// // GET a single item
// app.get('/api/items/:id', (req, res) => {
//     const item = items.find(i => i.id === parseInt(req.params.id));
//     if (!item) return res.status(404).send('Item not found');
//     res.json(item);
// });

// // POST (create) a new item - now at /api/items/create
// app.post('/api/items/create', (req, res) => {
//     if (!req.body.name) {
//         return res.status(400).send('Name is required');
//     }
    
//     const item = {
//         id: items.length + 1,
//         name: req.body.name
//     };
    
//     items.push(item);
//     res.status(201).json(item);
// });

// // PUT (update) an existing item
// app.put('/api/items/:id', (req, res) => {
//     const item = items.find(i => i.id === parseInt(req.params.id));
//     if (!item) return res.status(404).send('Item not found');
    
//     if (!req.body.name) {
//         return res.status(400).send('Name is required');
//     }
    
//     item.name = req.body.name;
//     res.json(item);
// });

// // DELETE an item
// app.delete('/api/items/:id', (req, res) => {
//     const itemIndex = items.findIndex(i => i.id === parseInt(req.params.id));
//     if (itemIndex === -1) return res.status(404).send('Item not found');
    
//     const deletedItem = items.splice(itemIndex, 1);
//     res.json(deletedItem);
// });

// // Start the server
// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
// });