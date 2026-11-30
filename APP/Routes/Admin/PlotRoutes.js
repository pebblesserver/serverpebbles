const express = require('express');
const { PlotsCreate, PlotList, PlotDelete } = require('../../Controller/Admin/PlotsController');
const PlotRoutes = express.Router();

PlotRoutes.post('/plots-create' , PlotsCreate);
PlotRoutes.get('/plots-list' , PlotList);
PlotRoutes.delete('/plots-delete/:id' , PlotDelete)

module.exports = PlotRoutes;