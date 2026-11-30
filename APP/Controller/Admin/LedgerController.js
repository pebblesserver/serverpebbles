const express = require('express');
const app = express();
const connection = require('../../Config/db');

//Define MiddleWares/////
app.use(express.json());

//Get Define Controllers///

let LedgerList = (req , res) => {

    const sql = `SELECT bk.BookingID AS ledger_id, bk.RegNo, bk.FirstName AS Name, 
    bk.PlotSize AS Plot_Size, 
    wz.arear_Amount, wz.Due_Amount, wz.Rec_Amount, 
    wz.Charges + wz.other_charges + wz.arear_Amount + wz.Special_Charges AS Total_Amount,
    wz.Bal_Amount, wz.bank_name ,wz.chequeno AS DepositNumber, wz.Remarks,
    wz.Month,wz.Rec_Date,wz.Charges,wz.other_charges, 
    wz.charges + wz.other_charges + wz.Special_Charges AS totalcharges
    ,wz.Surcharge,wz.Rec_By,wz.misc4,wz.misc1,bk.Address,bk.ContactNo,
    wz.Special_Charges FROM tbl_wiz wz , tblbknew bk 
    WHERE wz.ledger_id = bk.BookingID and
    wz.Month = (select max(Month) from tbl_wiz)  
    AND bk.BillingStatus = 'Residential' 
order by block;`;
    connection.query(sql , (error , result) => {
        console.log(error)
        if(error) return res.status(500).json({success: false, msg: 'There is an error in Server' ,  Error: error});
        if(result) return res.status(200).json({success: true, msg: "Data Get Succesfully" , Data: result});
    })
}

let LedgerListFromBooking = (req , res) => {

    const sql = `SELECT bk.BookingID AS ledger_id, bk.RegNo, bk.FirstName AS Name, 
    bk.PlotSize AS Plot_Size, bk.Block AS misc1,
   bk.Address,bk.ContactNo
     FROM tblbknew bk order by Name;`;
    connection.query(sql , (error , result) => {
        console.log(error)
        if(error) return res.status(500).json({success: false, msg: 'There is an error in Server' ,  Error: error});
        if(result) return res.status(200).json({success: true, msg: "Data Get Succesfully" , Data: result});
    })
}





let BillingUpdate = (req , res) => {

  const sql = `update tbl_wiz set Rec_Date=?,Rec_Amount=?,Bal_Amount=?,misc4=?,payment_type=?,bank_name=?,chequeno=?,Rec_By=?,Surcharge=?
   where ledger_id = ? and Month = ?`;
   const percentage = req.body.charges * 10 / 100;
//const percentage = req.body.charges
   console.log("percentage" , percentage);

   const setcharges = req.body.balancenew === 0 ? 0 : req.body.balancenew < 0 ? 0 : percentage;

  const {recdate , recamount, balancenew,depositno,paymenttype,bankname,chequeno,receivedby , month} = req.body;
  console.log(req.body);
  const id = req.params.id;
console.log(id);

  connection.query(sql , [recdate , recamount ,
     balancenew,depositno,paymenttype,bankname,chequeno,receivedby ,Number(setcharges), id , month] , (error , result) => {

    console.log(error);
    if (error) return res.status(500).json({success: false , msg: "DB Error" , Error: error});
    if (result) return res.status(200).json({success: true , msg: "Amount Updated Succefuly" , Data: result})
  })
}

let LedgerDelete = (req , res) => {

    const sql = `delete from products where id = ?`;
    const id = req.params.id;
    connection.query(sql , [id] , (error , result) => {
        if (error) return res.json({msg: "There is a Server Error" , Error: error});
        if (result) return res.json({msg: "Data Deleted Successfuly" , Data: result})
    })

}

let LoginPage = (req , res) => {

    const sql = `select * from tbl_users where UserName = ? and UserPassword =? and UserType = ?`;
    const {UserName , UserPassword , UserType} = req.body;
    connection.query(sql , [UserName , UserPassword , UserType] , (error , result) => {

        console.log(error);
         if (error) return res.status(500).json({success: false , msg: "DB Error" , Error: error});
         if (result.length>0) {

            return res.status(200).json({success: true , msg: "Amount Updated Succefuly" , Data: result})

         } else {

            return res.status(500).json({success: false , msg: "User Name/Password Incorrent" , Error: error});
         }

    })
}

let BillGenerate = (req , res) => {

    const sql = `insert into tbl_wiz 
    (Month,RegNo,Name,Adress,Contact,Charges,other_charges,Plot_Size,arear_Amount,Due_Amount,Total_Amount,ledger_id,
    Bal_Amount,Surcharge, misc1, Plot_id,Special_Charges)
     values 
     (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`;
    const newbalamount = Number(req.body.Bal_Amount);

     const recarear = req.body.onlybalance + req.body.onlysurcharge;
     const finalarear = newbalamount < 0 ? req.body.Bal_Amount : req.body.arear_Amount ;
    //   : req.body.Bal_Amount < 0 ? req.body.Bal_Amount : req.body.Bal_Amount > 0 ? req.body.arear_Amount: req.body.arear_Amount;
    const {Month,RegNo,Name,Adress,Contact,Charges,other_charges,Plot_Size,arear_Amount,
        Due_Amount,Total_Amount,ledger_id,Bal_Amount,Surcharge,misc1, Plot_id,Special_Charges
    } = req.body;



    connection.query(sql , [Month,RegNo,Name,Adress,Contact,Charges,other_charges,Plot_Size,
        arear_Amount,Due_Amount,Total_Amount,ledger_id,Bal_Amount,Surcharge,misc1, Plot_id,Special_Charges
    ] , (error , result) => {

        console.log(error);
    if (error) return res.status(500).json({success: false , msg: "DB Error" , Error: error});
    if (result) return res.status(200).json({success: true});

    })
}

let GetSpecialCharges = (req , res) => {

    const sql = `select * from tbl_wiz where Special_Charges > 0 and Month = (select max(Month) from tbl_wiz)`;
    connection.query(sql , (error , result) => {

         console.log(error);
    if (error) return res.status(500).json({success: false , msg: "DB Error" , Error: error});
    if (result) return res.status(200).json({success: true , msg: "Data Get Succesfully" , Data: result});

    })
}

let UpdateSpecialCharges = (req , res) => {

    const sql = `update tbl_wiz set Special_Charges = ? where ledger_id = ? and Month = (
    SELECT maxMonth FROM (SELECT MAX(Month) AS maxMonth FROM tbl_wiz) AS temp)`;
    const {chargesinput , ledgerid} = req.body;
    console.log(req.body);
    connection.query(sql , [chargesinput , ledgerid] ,(error , result) => {

         console.log(error);
    if (error) return res.status(500).json({success: false , msg: "DB Error" , Error: error});
    if (result) return res.status(200).json({success: true , msg: "Data Updated Succesfully" , Data: result});

    })
}

let DeleteSpecialCharges = (req , res) => {

    const sql = `update tbl_wiz set Special_Charges = 0.00 where ledger_id = ? and Month = (
    SELECT maxMonth FROM (SELECT MAX(Month) AS maxMonth FROM tbl_wiz) AS temp)`;
    const {deleteid} = req.body;
    console.log(req.body);
    connection.query(sql , [deleteid] ,(error , result) => {

         console.log(error);
    if (error) return res.status(500).json({success: false , msg: "DB Error" , Error: error});
    if (result) return res.status(200).json({success: true , msg: "Data Deleted Succesfully" , Data: result});

    })
}

const listcharges = (req , res) => {

    const sql = `select ChargesID, PlotSize , Charges, OtherCharges, UnderConstructionCharges,
    Charges + OtherCharges AS TotalCharges
     from tblcharges`;
    connection.query(sql , (error , result) => {

        console.log(error);
        if (error) return res.staus(500).json({success: false , msg: "DB Error" , Error : error})
            if (result) return res.status(200).json({success: true , msg: 'Data Get Succesfully' , Data: result})
    })
}

const listchargesbyid = (req , res) => {

    const sql = `select ChargesID, PlotSize , Charges, OtherCharges, UnderConstructionCharges,
    Charges + OtherCharges AS TotalCharges from tblcharges where ChargesID = ?`;
    const id = req.params.id;
    connection.query(sql , [id] , (error , result) => {

        console.log(error);
        if (error) return res.status(500).json({success: false , msg: "DB Error" , Error : error})
            if (result) return res.status(200).json({success: true , msg: 'Data Get Succesfully' , Data: result})
    })
}

let CreateBill = (req , res) => {

    const sql = `insert into tbl_wiz (Month, RegNo, Name , Adress , Contact , Charges , other_charges , 
    Plot_Size, arear_Amount , Due_Amount , Total_Amount , Rec_Amount, Bal_Amount, Surcharge ,misc1, ledger_id,Special_Charges) values 
    (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`; 
    const addsurcharge = (Number(req.body.charges) + Number(req.body.othercharges)) * 10 / 100;
    const {lastdate, search , name , address , contact,charges , othercharges,plotsize,
         dueamount , totalamount ,block,ledgerid, specialcharges } = req.body;
console.log(req.body);
connection.query(sql , [lastdate, search , name , address , contact,Number(charges) , Number(othercharges),plotsize,0.00,
         Number(dueamount) , Number(totalamount) ,null,0.00,addsurcharge,block,parseInt(ledgerid), Number(specialcharges)] , (error , result) => {

             console.log(error);
        if (error) return res.status(500).json({success: false , msg: "DB Error" , Error : error})
            if (result) {

                const sql = `update tblbknew set Address = ? , BillingStatus = 'Residential' where BookingID = ?`;
                connection.query(sql , [address , ledgerid] , (error , result) => {

                    console.log(error);
                    if (error) return res.status(500).json({success: false , msg: "DB ERROR Update New Bill"});
                    return res.status(200).json({success: true , msg: 'Data Get Succesfully' , Data: result})
                })
            }


         })         


}

let LastDate = (req , res) => {

    const sql = `SELECT MAX(Month) AS maxMonth FROM tbl_wiz`;

    connection.query(sql , (error , result) => {

         console.log(error);
        if (error) return res.status(500).json({success: false , msg: "DB Error" , Error : error})
            if (result) return res.status(200).json({success: true , msg: 'Data Get Succesfully' , Data: result})
    })
}

let listforEdit = (req , res) => {

    const sql = `SELECT *
     FROM tbl_wiz where Month = (
    SELECT maxMonth FROM (SELECT MAX(Month) AS maxMonth FROM tbl_wiz) AS temp) order by Name;`;
    connection.query(sql , (error , result) => {
        console.log(error)
        if(error) return res.status(500).json({success: false, msg: 'There is an error in Server' ,  Error: error});
        if(result) return res.status(200).json({success: true, msg: "Data Get Succesfully" , Data: result});
    })
}

let updatelistedit = (req , res) => {

    const sql = `update tbl_wiz set arear_Amount = ? , Total_Amount = ? , Bal_Amount = ? , Remarks = ? where ledger_id = ?
    and Month = (select MAX(Month) from tbl_wiz)`;

    const newtotalamount = Number(req.body.dueamount) + Number(req.body.arearamount) + Number(req.body.specialcharges);
    const newbalanceamount = Number(req.body.dueamount) + Number(req.body.arearamount) + Number(req.body.specialcharges);
    const {arearamount , remarks} = req.body;
    const id = req.params.id;

    connection.query(sql , [arearamount , newtotalamount , newbalanceamount, remarks , id] , (error , result) => {

        console.log(error)
        if(error) return res.status(500).json({success: false, msg: 'There is an error in Server' ,  Error: error});
        if(result) return res.status(200).json({success: true, msg: "Update Data Succefully" , Data: result});
    })
}

let GetBillingLedger = (req , res) => {

    const sql = `select Month AS Billing_Month,
Rec_Date AS Received_Date,
Round(arear_Amount, 0) As Arear_Amount,
Round(Due_Amount, 0) As Due_Amount,
Round(Total_Amount, 0) As Total_Amount,
Round(other_charges, 0) As Other_Charges,
Round(Rec_Amount, 0) As Received_Amount,
Total_Amount + other_charges As Balance from tbl_wiz where ledger_id = ?`;

const id = req.params.id;

connection.query(sql , [id] , (error , result) => {

     console.log(error)
        if(error) return res.status(500).json({success: false, msg: 'There is an error in Server' ,  Error: error});
        if(result) return res.status(200).json({success: true, msg: "Data Get Succefully" , Data: result});
})

}

let GetDefaulters = (req , res) => {

    const sql = `SELECT ROW_NUMBER() OVER (ORDER BY Total_Amount DESC) AS SrNo,
     name AS Name, regno AS RegNo, arear_amount AS Arear_Amount, arear_Amount + Charges + other_charges + Special_Charges AS
      Total_Amount, contact AS Contact, '' AS Remarks FROM tbl_wiz WHERE arear_amount > 10000 AND 
      month = (SELECT MAX(month) FROM tbl_wiz);
`;


connection.query(sql , (error , result) => {

     console.log(error)
        if(error) return res.status(500).json({success: false, msg: 'There is an error in Server' ,  Error: error});
        if(result) return res.status(200).json({success: true, msg: "Data Get Succefully" , Data: result});
})

}

let MonthlyGetDefaulters = (req , res) => {

    const sql = `SELECT 
    ROW_NUMBER() OVER (ORDER BY total_amount DESC) AS SrNo,
    Name AS Name,
    RegNo AS RegNo,
    arear_Amount AS Arear_Amount,
    Rec_Amount AS Rec_Amount,
    Total_Amount AS Total_Amount,
    Bal_Amount AS Balance,
    Contact AS Contact
FROM tbl_wiz
WHERE arear_amount BETWEEN 1 AND 10000
  AND Month = (SELECT MAX(Month) FROM tbl_wiz)

UNION ALL

SELECT 
    NULL AS SrNo,
    'Total' AS Name,
    NULL AS RegNo,
    SUM(arear_amount) AS Arear_Amount,
    SUM(Rec_Amount) AS Rec_Amount,
    SUM(Total_Amount) AS Total_Amount,
    NULL AS Bal_Amount,
    Contact AS Contact
FROM tbl_wiz
WHERE arear_amount BETWEEN 1 AND 10000
  AND Month = (SELECT MAX(Month) FROM tbl_wiz)

ORDER BY SrNo ASC;

`;


connection.query(sql , (error , result) => {

     console.log(error)
        if(error) return res.status(500).json({success: false, msg: 'There is an error in Server' ,  Error: error});
        if(result) return res.status(200).json({success: true, msg: "Data Get Succefully" , Data: result});
})

}


let GetYearlyLedger = (req , res) => {

    const sql = `SELECT Month AS Result, COUNT(Due_Amount) AS Total_Bills, 
    sum(due_amount) AS Charges, sum(other_charges) AS OtherCharges, sum(due_amount) + sum(other_charges) as TotalCharges, 
    Round(SUM(arear_Amount),0) AS Arear_Amount, Round(sum(due_amount) + SUM(other_charges) + SUM(arear_Amount),0) 
    AS total_amount, Round(SUM(Rec_Amount),0) AS Total_Receive_Amount, 
    Round((sum(due_amount) + sum(other_charges) + SUM(arear_Amount)) - Sum(rec_amount),0) as Balance
     FROM tbl_wiz where month between '2021-07-01' and (Select max(month) from tbl_wiz) GROUP BY Month ORDER BY Month DESC;

`;


connection.query(sql , (error , result) => {

     console.log(error)
        if(error) return res.status(500).json({success: false, msg: 'There is an error in Server' ,  Error: error});
        if(result) return res.status(200).json({success: true, msg: "Data Get Succefully" , Data: result});
})

}


module.exports = {LedgerList , LedgerDelete , BillingUpdate , LoginPage ,BillGenerate , GetSpecialCharges , UpdateSpecialCharges,
    DeleteSpecialCharges, LedgerListFromBooking, listcharges , listchargesbyid , CreateBill, LastDate, listforEdit, updatelistedit,
    GetBillingLedger , GetDefaulters, GetYearlyLedger,MonthlyGetDefaulters
}