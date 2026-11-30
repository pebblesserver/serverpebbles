const express = require('express');
const { ClientList, ClientDelete, ClientUpdate, ClientCreate, MaxBookingID } = require('../../Controller/Admin/ClientController');
const ClientRoutes = express.Router();

ClientRoutes.get('/client-list' , ClientList);
ClientRoutes.delete('/client-delete/:id' , ClientDelete)
ClientRoutes.put('/client-update/:id' , ClientUpdate)
ClientRoutes.post('/client-create' , ClientCreate)
ClientRoutes.get('/maxbookingid' , MaxBookingID)


module.exports = ClientRoutes;