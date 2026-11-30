const express = require('express');
const { NomineeList, NomineeDelete, NomineeCreate } = require('../../Controller/Admin/NomineeController');
const NomineeRoutes = express.Router();

NomineeRoutes.get('/nominee-list' , NomineeList);
NomineeRoutes.delete('/nominee-delete/:id' , NomineeDelete)
NomineeRoutes.post('/nominee-create' , NomineeCreate)

module.exports = NomineeRoutes
