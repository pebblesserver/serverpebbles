const connection = require('../Config/db');

let DubplicateRegNumber = (req , res , next) => {

    const sql = `select * from tbl_wiz where ledger_id = ? LIMIT 1`;
    const {ledgerid} = req.body;

    connection.query(sql , [ledgerid] , (error , result) => {

        console.log(error);
        if (error) return res.status(500).json({success: false , msg: "DB Error" , Error: error});

        if (result.length>0) {

            return res.status(500).json({success: false , msg: "Request Plot Number Already Billing"})
        } else {

            next();
        }
    })
}

module.exports = {DubplicateRegNumber}