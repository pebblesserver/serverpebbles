const express = require('express');
const app = express();
const connection = require('../../Config/db')
//Define MiddleWares/////
app.use(express.json());

let ClientList = (req , res) => {

    const sql = `SELECT ROW_NUMBER() OVER (order by Cl.ClientId) AS SrNo,
      cl.ClientId,  cl.BookingID,  cl.RegNo,  cl.Block,  cl.PlotNo,  cl.PlotType,  cl.PlotStatus,
      cl.FirstName,  cl.FatherName,  cl.HusbandName,  cl.ContactNo,  cl.PlotSize,  cl.DOB,  cl.CNIC,  cl.BookingDate,
  cl.RegistryDate, cl.Address,  cl.CityName,  cl.StatusID,  cl.PlotPrice, cl.PlotPriceDue,  cl.PlotPriceRec,
  cl.PlotSurcharge,  cl.Gender,  cl.FileLink,  cl.FileAvail,  cl.IsRegLetter
FROM tbl_clients AS cl;
`;
    connection.query(sql , (error , result) => {
        if (error) return res.json({msg: 'Data Not Get By Server' , Error: error});
        if (result) return res.json({msg: 'Data Get Succesfuly' , Data: result})    })
}

let ClientDelete = (req , res) => {
    const sql ='Delete From tbl_clients where ClientId = ?';
    const id = req.params.id;
    connection.query(sql , [id] , (error , result) => {
        if (error) return res.json({msg: "There is an Error in Server" , Error: error});
        if (result) return res.json({msg: "Data Deleted Succesfully" , Data: result})
    })
}

let ClientUpdate = (req , res) => {

    const sql = `UPDATE tbl_clients 
    SET 
      BookingID = ?, RegNo = ?, Block = ?, PlotNo = ?, PlotType = ?, PlotStatus = ?,
      FirstName = ?, FatherName = ?, HusbandName = ?, ContactNo = ?, PlotSize = ?, 
      DOB = ?, CNIC = ?, BookingDate = ?, RegistryDate = ?, Address = ?, CityName = ?, 
      StatusID = ?, PlotPrice = ?, PlotPriceDue = ?, PlotPriceRec = ?, PlotSurcharge = ?, 
      Gender = ?, FileLink = ?, FileAvail = ?, IsRegLetter = ?
    WHERE ClientId = ?`;

const id = req.params.id;
const {
    BookingID, ClientRegNo, Block, PlotNo, PlotType, PlotStatus,
    FirstName, FatherName, HusbandName, ContactNo, PlotSize,
    DOB, CNIC, BookingDate, RegistryDate, ClientAddress, CityName,
    StatusID, PlotPrice, PlotPriceDue, PlotPriceRec, PlotSurcharge,
    Gender, FileLink, FileAvail, IsRegLetter
  } = req.body;
const values = [
    BookingID, ClientRegNo, Block, PlotNo, PlotType, PlotStatus,
    FirstName, FatherName, HusbandName, ContactNo, PlotSize,
    DOB, CNIC, BookingDate, RegistryDate, ClientAddress, CityName,
    StatusID, PlotPrice, PlotPriceDue, PlotPriceRec, PlotSurcharge,
    Gender, FileLink, FileAvail, IsRegLetter,
    id
  ];



    connection.query(sql ,values, (error , result) => {
        if (error) return res.json({msg: "There is an Error in Server" , Error: error});
        if (result) return res.json({msg: "Data Updated Succesfully" , Data: result})
    })
}


let ClientCreate = (req, res) => {
  const sql = `INSERT INTO tbl_clients (BookingID, RegNo, Block, PlotNo, PlotType, PlotStatus,
    FirstName, FatherName, HusbandName, ContactNo, PlotSize,
    DOB, CNIC, BookingDate, RegistryDate, Address, CityName,
    StatusID, PlotPrice, PlotPriceDue, PlotPriceRec, PlotSurcharge,
    Gender, FileLink, FileAvail, IsRegLetter) VALUES (?, ?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`;
  const {
    BookingID, RegNo, Block, PlotNo, PlotType, PlotStatus,
    FirstName, FatherName, HusbandName, ContactNo, PlotSize,
    DOB, CNIC, BookingDate, RegistryDate, Address, CityName,
    StatusID, PlotPrice, PlotPriceDue, PlotPriceRec, PlotSurcharge,
    Gender, FileLink, FileAvail, IsRegLetter
  } = req.body;
const values = [
    BookingID, RegNo, Block, PlotNo, PlotType, PlotStatus,
    FirstName, FatherName, HusbandName, ContactNo, PlotSize,
    DOB, CNIC, BookingDate, RegistryDate, Address, CityName,
    StatusID, PlotPrice, PlotPriceDue, PlotPriceRec, PlotSurcharge,
    Gender, FileLink, FileAvail, IsRegLetter
  ];

  connection.query(sql, values, (error, result) => {
    if (error) {
      return res.json({ msg: "There is an Error in Server", Error: error });
    }
    return res.json({ msg: "Data Added Successfully", Data: result });
  });
};

let MaxBookingID = (req , res) => {

  sql = `SELECT MAX(BookingID) AS maxid FROM tbl_clients`;
  connection.query(sql , (error , result) => {
    if (error) {
      return res.json({ msg: "There is an Error in Server", Error: error });
    }
    return res.json({ msg: "Data Added Successfully", Data: result });
  })
}

module.exports = {ClientList , ClientDelete , ClientUpdate , ClientCreate , MaxBookingID}