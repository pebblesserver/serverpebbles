const express = require("express");
const connection = require("../../Config/db");

let GetFriendName = (req , res) => {

    const sql = `SELECT * FROM tbl_users WHERE UserName = ? 
    AND FriendName = ?`;

    const {username , confirmname} = req.body;
    console.log(req.body)

    connection.query(sql , [username , confirmname] , (error , result) => {

       
        if (error) return res.status(500).json({success: false , msg: "DB Error" , Error: error});
if (result.length>0) {

    return res.status(200).json({success: true , msg: "Data Get Succesfuly"});
} else {

    return res.status(404).json({success: true , msg: "No Record Found"});
}
    })
}

let GetFriendName2 = (req , res) => {

    const sql = `SELECT * FROM tbl_users where UserName = ?`;
    const name = req.params.name;

   

    connection.query(sql  , [name] , (error , result) => {

       
        if (error) return res.status(500).json({success: false , msg: "DB Error" , Error: error});
if (result) {

    return res.status(200).json({success: true , msg: "Data Get Succesfuly" , Data: result});
} else {

    return res.status(404).json({success: true , msg: "No Record Found"});
}
    })
}

let UpdatePassword = (req , res) => {

    const sql = `update tbl_users set UserPassword = ? , FriendName = ? WHERE UserName = ?`;

    const {UserName , ConfirmName} = req.body;
    const name = req.params.name;
    console.log(req.body)

    connection.query(sql , [UserName , ConfirmName , name] , (error , result) => {

       
        if (error) return res.status(500).json({success: false , msg: "DB Error" , Error: error});
        if (result) return res.status(200).json({success: true , msg: "Data Update Succesfuly"});

    })
}

module.exports = {GetFriendName , GetFriendName2 , UpdatePassword}