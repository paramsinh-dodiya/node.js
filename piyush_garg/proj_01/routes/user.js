const express = require('express');

const { handleGetAllUsers, handleGetUserById, handleUpdateUserById, handleDeleteUserById, handleCreateNewUser} = require("../controllers/user")

const router = express.Router();

// Routes
// router.get('/users', async (req, res) => {
//     const allDbUsers = await User.find({});
//     const html = `
//     <ul>
//     ${allDbUsers.map(user => `<li>${user.firstName} ${user.lastName} - ${user.email}</li>`).join('')}
//     </ul>`
//     return res.send(html);
// });

router.route('/')
    .get(handleGetAllUsers)
    .post(handleCreateNewUser)

// grouping get,patch, delete in route '/:id'

router.route('/:id')
    .get(handleGetUserById)
    // PATCH - Update user
    .patch(handleUpdateUserById)

    // DELETE - Remove user
    .delete(handleDeleteUserById);


module.exports = router;