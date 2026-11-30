const express = require('express');
const LedgerRoutes = express.Router();

// Import controller functions
const { LedgerList, LedgerDelete, BillingUpdate, LoginPage, BillGenerate, GetSpecialCharges, UpdateSpecialCharges, DeleteSpecialCharges, LedgerListFromBooking, listcharges, listchargesbyid, CreateBill, LastDate, listforEdit, updatelistedit, GetBillingLedger, GetDefaulters, GetYearlyLedger, MonthlyGetDefaulters } = require('../../Controller/Admin/LedgerController');
const { DubplicateRegNumber } = require('../../Middleware/DuplicateRegistrationNumber');

// Define routes
LedgerRoutes.get('/billing-list', LedgerList);
LedgerRoutes.put('/billing-update/:id', BillingUpdate)
LedgerRoutes.delete('/ledger-delete/:id' , LedgerDelete)
LedgerRoutes.post('/login' , LoginPage);
LedgerRoutes.post('/bill-generate' , BillGenerate);
LedgerRoutes.get('/getspecialcharges' , GetSpecialCharges);
LedgerRoutes.put('/updatedspecialcharges', UpdateSpecialCharges);
LedgerRoutes.put('/deletespecialcharges', DeleteSpecialCharges);
LedgerRoutes.get('/billing-bookinglist', LedgerListFromBooking);
LedgerRoutes.get('/billing-charges' , listcharges);
LedgerRoutes.get('/billing-chargesbyid/:id' , listchargesbyid);
LedgerRoutes.post('/addbilling', DubplicateRegNumber , CreateBill);
LedgerRoutes.get('/lastdate' , LastDate);
LedgerRoutes.get('/listforedit', listforEdit);
LedgerRoutes.put('/updatelistedit/:id', updatelistedit);
LedgerRoutes.get('/billinledger/:id' , GetBillingLedger);
LedgerRoutes.get('/defaulters' , GetDefaulters);
LedgerRoutes.get('/monthlydefaulters' , MonthlyGetDefaulters);
LedgerRoutes.get('/getyearlyledger' , GetYearlyLedger);

module.exports = LedgerRoutes;
