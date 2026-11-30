const express = require('express');
const app = express();
const connection = require('../../Config/db')
//Define MiddleWares/////
app.use(express.json());


let NomineeList = (req , res) => {
    const sql = `select ROW_NUMBER() OVER (order by NomineeId) AS SrNo, cl.RegNo, nm.NomineeId,
     nm.NomineeName,nm.NomineeContact,nm.NomineeNIC,nm.NomineeRelation from tbl_nominee nm , 
     tbl_clients cl where cl.ClientId = nm.NomineeId;
`
connection.query(sql , (error , result) => {
    if (error) return res.json({msg: "There is an Error in Server" , Error: error});
    if (result) return res.json({msg: "Data Get Succesfully" , Data: result})
})
}

let NomineeDelete = (req , res) => {

    const sql = `Delete From tbl_nominee where NomineeId = ?`;
    const id = req.params.id;
    connection.query(sql , [id] , (error , result) => {
        if (error) return res.json({msg: "There is an Error" , Error: error});
        if (result) return res.json({msg: "Data Deleted Succesfully" , Data: result})
    })
}

let NomineeCreate = (req , res) => {

    const sql = `INSERT INTO tbl_nominee (NomineeName) VALUES (?)`;
    const NomineeName = req.body.NomineeName;
    connection.query(sql , [NomineeName] , (error , result) => {
if (error) return res.json({msg: "There is an Error" , Error: error});
        if (result) return res.json({msg: "Data Deleted Succesfully" , Data: result})
    

    })
}

module.exports = {NomineeList , NomineeDelete , NomineeCreate}