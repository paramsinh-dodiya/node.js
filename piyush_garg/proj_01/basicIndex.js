const express = require('express');
const fs = require('fs');
// const mongoose = require('mongoose');
const users = require('./MOCK_DATA.json');
const { type } = require('os');
const app = express();
const PORT = 3000;

// Database connection
// mongoose.connect('mongodb://127.0.0.1:27017/proj_01db')
// .then(() => console.log("MongoDB connected"))
// .catch((err) => console.log("MongoDB connection error:", err));

// // Schema
// const userSchema = new mongoose.Schema({
//     firstName: {
//         type: String,
//         required: true,
//     },
//     lastName: {
//         type: String,

//     },
//     email: {
//         type: String,
//         required: true,
//         unique: true,
//     },
//     jobTitle: {
//         type: String,

//     },
//     gender: {
//         type: String,
//     }

// })

// // Model
// const User = mongoose.model('user', userSchema)


// Middleware - plug in

app.use(express.urlencoded({ extended: false })); // to parse form data

app.use((req, res, next) => {
    fs.appendFile('server.log', `${Date.now()} : ${req.method} : ${req.path}\n`, (err, data) => {
       next();
    });
})
// app.use((req, res, next) => {
    // console.log("hello from middleware 1");
    // // return res.end("hey")
    // req.myName = "paramsinh"
    // next();
// });

// app.use((req, res, next) => {
//     console.log("hello from middleware 2", req.myName);// its accessing the value set in previous middleware
//     next();
// });


// Routes
app.get('/users', (req, res) => {
    const html = `
    <ul>
    ${users.map(user => `<li>${user.first_name} ${user.last_name}</li>`).join('')}
    </ul>`
    return res.send(html);
});

//Rest API
app.get('/api/users', (req, res) => {
    res.setHeader('X-Myname', 'paramsinh'); // custom header
    //always add X- to custom-header
    return res.json(users); 
})

// app.get('/api/users/:id', (req, res) => {
//     const id = Number(req.params.id);
//     const user = users.find((user) => user.id === id);
//     return res.json(user);
// });

// app.patch('/api/users/:id', (req, res) => {
//     //TODO : Edit user with id
//     return res.json({ status: 'pending' });
// });

// app.delete('/api/users/:id', (req, res) => {
//     //TODO : Delete user with id
//     return res.json({ status: 'pending' });
// });


app.post('/api/users', (req, res) => {
    //TODO : create a new user
    const body = req.body;
    if (!body || !body.first_name || !body.last_name || !body.gender || !body.job_title || !body.email) {
        return res.status(400).json({ msg : "All field must be required"})
    }
    users.push({...body, id: users.length + 1}); // adding new user to the array
    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), (err,data) => { 
        return res.status(201).json({ status: 'success', id: users.length  });
    });
   
})

// grouping get,patch, delete in route '/api/users/:id'

app.route('/api/users/:id')
    .get((req, res) => {
        const id = Number(req.params.id);
        const user = users.find((user) => user.id === id);
        if (!user) return res.status(404).json({error : "user not found"}) 
        return res.json(user);
    })
    // PATCH - Update user
    .patch((req, res) => {
    const id = Number(req.params.id);
    const body = req.body;

    const userIndex = users.findIndex(user => user.id === id);
    if (userIndex === -1) {
        return res.status(404).json({ status: 'error', message: 'User not found' });
    }

    users[userIndex] = { ...users[userIndex], ...body };

    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), (err) => {
        if (err) return res.status(500).json({ status: 'error', message: 'Failed to update user' });
        return res.json({ status: 'success', user: users[userIndex] });
    });
})

    // DELETE - Remove user
    .delete((req, res) => {
    const id = Number(req.params.id);

    const userIndex = users.findIndex(user => user.id === id);
    if (userIndex === -1) {
        return res.status(404).json({ status: 'error', message: 'User not found' });
    }

    const deletedUser = users.splice(userIndex, 1)[0];

    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), (err) => {
        if (err) return res.status(500).json({ status: 'error', message: 'Failed to delete user' });
        return res.json({ status: 'success', user: deletedUser });
    });
});


app.listen(PORT, () => console.log(`server started at port ${PORT}`));

