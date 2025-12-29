let users = [
    { id: 1, name: "Ali", email: "ali@example.com" },
    { id: 2, name: "Sara", email: "sara@example.com" }
];

const generateId = () => {
    return users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
};

exports.getAllUsers = (req, res) => {
    res.status(200).json({
        status: 'success',
        results: users.length,
        data: { users }
    });
};

exports.getUserById = (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({
            status: 'fail',
            message: 'User not found'
        });
    }

    res.status(200).json({
        status: 'success',
        data: { user }
    });
};

exports.createUser = (req, res) => {
    if (!req.body.name || !req.body.email) {
        return res.status(400).json({
            status: 'fail',
            message: 'Please provide name and email'
        });
    }

    const newUser = {
        id: generateId(),
        name: req.body.name,
        email: req.body.email
    };

    users.push(newUser);

    res.status(201).json({
        status: 'success',
        data: { user: newUser }
    });
};

exports.updateUser = (req, res) => {
    const id = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === id);

    if (userIndex === -1) {
        return res.status(404).json({
            status: 'fail',
            message: 'User not found'
        });
    }

    const updatedUser = {
        ...users[userIndex],
        ...req.body 
    };

    users[userIndex] = updatedUser;

    res.status(200).json({
        status: 'success',
        data: { user: updatedUser }
    });
};

exports.deleteUser = (req, res) => {
    const id = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === id);

    if (userIndex === -1) {
        return res.status(404).json({
            status: 'fail',
            message: 'User not found'
        });
    }

    users.splice(userIndex, 1);

    res.status(204).json({
        status: 'success',
        data: null
    });
};