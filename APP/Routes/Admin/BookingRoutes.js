const express = require('express');
const { GetBookingList, UpdateBookingList, GetTransferData, CreatePlotTransfer, GetBuyerData } = require('../../Controller/Admin/BookingController');
const upload = require('../../Multer');
const BookingRoutes = express.Router();

BookingRoutes.get('/booking-list' , GetBookingList);
BookingRoutes.put('/booking-update/:id' , UpdateBookingList);
BookingRoutes.get('/transfer-list/:id' , GetTransferData);
// BookingRoutes.post('/createplottransfer',upload.single("image"), CreatePlotTransfer);
BookingRoutes.post('/createplottransfer', CreatePlotTransfer);
BookingRoutes.get('/getbuyerdata' , GetBuyerData);

module.exports = BookingRoutes