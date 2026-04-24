const express = require('express');
const router = express.Router();

let users = [
    { id: 1, name: "John" },
    { id: 2, name: "Jane" }
];

router.get('/', (req, res) => {
    res.json(users);
});

router.post('/', (req, res) => {
    const { id, name } = req.body;

    if (!id || !name) {
        return res.status(400).json({
            error: "ID and name are required"
        });
    }

    const newUser = { id, name };
    users.push(newUser);

    res.status(201).json({
        message: "User added successfully",
        user: newUser
    });
});

router.get('/:id', (req, res) => {
    const userId = parseInt(req.params.id);

    const user = users.find(u => u.id === userId);

    if (!user) {
        return res.status(404).json({
            error: "User not found"
        });
    }

    res.json(user);
});

module.exports = router;