// controllers/userController.js

// محاكاة قاعدة بيانات في الذاكرة (RAM)
let users = [
    { id: 1, name: "Ali", email: "ali@example.com" },
    { id: 2, name: "Sara", email: "sara@example.com" }
];

// دالة مساعدة لتوليد ID جديد
const generateId = () => {
    return users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
};

// 1. GET /users - جلب كل المستخدمين
exports.getAllUsers = (req, res) => {
    res.status(200).json({
        status: 'success',
        results: users.length,
        data: { users }
    });
};

// 2. GET /users/:id - جلب مستخدم محدد
exports.getUserById = (req, res) => {
    const id = parseInt(req.params.id); // تحويل الـ ID من نص إلى رقم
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

// 3. POST /users - إضافة مستخدم جديد
exports.createUser = (req, res) => {
    // تحقق بسيط من البيانات (Validation)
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

    res.status(201).json({ // 201 تعني Created
        status: 'success',
        data: { user: newUser }
    });
};

// 4. PUT /users/:id - تعديل بيانات مستخدم
exports.updateUser = (req, res) => {
    const id = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === id);

    if (userIndex === -1) {
        return res.status(404).json({
            status: 'fail',
            message: 'User not found'
        });
    }

    // تحديث البيانات (دمج البيانات القديمة مع الجديدة)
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

// 5. DELETE /users/:id - حذف مستخدم
exports.deleteUser = (req, res) => {
    const id = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === id);

    if (userIndex === -1) {
        return res.status(404).json({
            status: 'fail',
            message: 'User not found'
        });
    }

    // حذف العنصر من المصفوفة
    users.splice(userIndex, 1);

    res.status(204).json({ // 204 تعني No Content (تم الحذف بنجاح ولا يوجد محتوى للرد)
        status: 'success',
        data: null
    });
};