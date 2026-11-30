const express = require("express");
const { GetFriendName, GetFriendName2, UpdatePassword } = require("../../Controller/Admin/UserController");
const UserRouter = express.Router();

UserRouter.post('/get-confirmuser' , GetFriendName);
UserRouter.get('/getfriendname/:name' , GetFriendName2);
UserRouter.put('/updatepassword/:name' , UpdatePassword);

module.exports = UserRouter