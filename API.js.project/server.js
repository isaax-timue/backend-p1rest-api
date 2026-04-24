const express = require('express');
const app = express();

app.use(express.json());

// FIRST ROUTE
app.get('/', (req, res) => {
    res.json({ message: "Server is running 🚀" });
});

let users = [
    { id: 1, name: "John" },
    { id: 2, name: "Jane" }
];

// SECOND ROUTE
app.get('/users', (req, res) => {
    res.json(users);
});

// THIRD ROUTE
app.post('/users', (req, res) => {
    const newUser = req.body;

    users.push(newUser);

    res.json({
        message: "User added successfully",
        user: newUser
    });
});

// START SERVER
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});