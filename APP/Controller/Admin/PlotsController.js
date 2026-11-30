const express = require('express');
const app = express();
const connection = require('../../Config/db');

//Define MiddleWares/////
app.use(express.json());

let PlotList = (req , res) => {

    const sql = `Select ROW_NUMBER() OVER (order by PlotId) AS SrNo,PlotId,
     PlotNumber ,PlotBlock, PlotSize , PlotCategory, PlotStatus , RegistrationNumber from tbl_plots`;

     connection.query(sql , (error , result) => {
if (error) return res.json({msg: "There is an Error in Server" , Error: error})
            if (result) return res.json({msg: "Data Added Successfully" , Data: result})
     })
}

let PlotsCreate = (req , res) => {

    const sql = `INSERT INTO tbl_plots (PlotNumber ,PlotBlock, PlotSize , PlotCategory, PlotStatus , RegistrationNumber) 
    VALUES (?,?,?,?,?,?)`;
    const {PlotNumber ,PlotBlock, PlotSize , PlotCategory, PlotStatus ,RegistrationNumber} = req.body;
    const values = [PlotNumber ,PlotBlock, PlotSize , PlotCategory, PlotStatus , RegistrationNumber];


    connection.query(sql , values , (error , result) => {

        if (error) return res.json({msg: "There is an Error in Server" , Error: error})
            if (result) return res.json({msg: "Data Added Successfully" , Data: result})

    })
}

let PlotDelete = (req , res) => {

    const sql = `delete from tbl_plots where PlotId = ?`;
    const id = req.params.id;
    
    connection.query(sql , [id] , (error , result) => {

        if (error) return res.json({msg: "There is an Error in Server" , Error: error})
            if (result) return res.json({msg: "Data Deleted Successfully" , Data: result})

    })
}

module.exports = {PlotsCreate , PlotList , PlotDelete}
