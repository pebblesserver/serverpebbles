const connection = require('../../Config/db');

let GetBookingList = (req , res) => {

      const sql = `SELECT bk.BookingID, bk.RegNo, bk.Block, bk.PlotNo, bk.FirstName, 
      bk.FatherName, bk.HusbandName, bk.ContactNo, bk.PlotSize, bk.DOB AS dob, bk.CNIC AS cnic,
       bk.BookingDate, bk.RegistryDate, bk.Address, bk.CityName, bk.StatusID, bk.PlotPrice, 
       bk.PlotPriceDue, bk.PlotPriceRec, bk.PlotSurcharge, bk.Gender, bk.FileLink, bk.FileAvail, 
       bk.IsRegLetter, bk.BillingStatus, nc.WaterConnection , nc.GasNOC , nc.WapdaNoc, nc.NetMeteringNoc ,
        nc.MapFee, nm.NomineeName, nm.NomineeContact,nm.NomineeNIC,nm.NomineeRelation, wz.Bal_Amount,bk.Relation 
        FROM tblbknew bk LEFT JOIN tblnomi nm ON bk.BookingID = nm.NomineeID LEFT JOIN tblnoc nc ON 
        bk.BookingID = nc.BookingID LEFT JOIN tbl_wiz wz ON bk.BookingID = wz.ledger_id 
        AND wz.Month = (SELECT MAX(Month) FROM tbl_wiz)`;


connection.query(sql , (error , result) => {

     console.log(error)
        if(error) return res.status(500).json({success: false, msg: 'There is an error in Server' ,  Error: error});
        if(result) return res.status(200).json({success: true, msg: "Data Get Succefully" , Data: result});
})

}

let UpdateBookingList = (req , res) => {

    const sql = `UPDATE tblbknew bk , tblnomi nm , tblnoc nc 
    SET 
    bk.RegNo = ?,
  bk.Address=?,
  bk.BillingStatus = ?,
  bk.Block = ?,
  bk.BookingDate= ?,
  bk.CNIC= ?,
  bk.CityName= ?,
  bk.ContactNo= ?,
  bk.DOB= ?,
  bk.FatherName= ?,
  bk.FileAvail= ?,
  bk.FirstName= ?,
  nc.GasNoc= ?,
  bk.Gender= ?,
  bk.HusbandName= ?,
  bk.IsRegLetter= ?,
  nc.MapFee= ?,
  nc.NetMeteringNoc= ?,
  nm.NomineeContact= ?,
  nm.NomineeNIC= ?,
  nm.NomineeName= ?,
  nm.NomineeRelation= ?,
  bk.PlotNo= ?,
  bk.PlotPrice= ?,
  bk.PlotPriceDue= ?,
  bk.PlotPriceRec= ?,
  bk.PlotSize= ?,
  bk.PlotSurcharge= ?,
  bk.RegistryDate= ?,
  nc.WapdaNoc= ?,
  nc.WaterConnection= ?,
  bk.Relation=?
     WHERE bk.BookingID = ?
     AND bk.BookingID = nm.NomineeID 
     AND bk.BookingID = nm.NomineeID 
     AND bk.BookingID = nc.BookingID;
`;

const {regno,address,billingstatus,block,
bookingdate,cnic,cityname,contactno,dob,fathername,fileavail,firstname,gasnoc,gender,husbandname,isregletter,mapfee,
netmeteringnoc,nomineecontact,nomineenic,nomineename,nomineerelation,plotno,plotprice,plotpricedue,plotpricerec,plotsize,
plotsurcharge,registrydate,wapdanoc,waterconnection,relation} = req.body;
const id = req.params.id;

connection.query(sql , [regno,address,billingstatus,block,
bookingdate,cnic,cityname,contactno,dob,fathername,fileavail,firstname,gasnoc,gender,husbandname,isregletter,mapfee,
netmeteringnoc,nomineecontact,nomineenic,nomineename,nomineerelation,plotno,plotprice,plotpricedue,plotpricerec,plotsize,
plotsurcharge,registrydate,wapdanoc,waterconnection,relation, id] , (error , result) => {

     console.log(error)
        if(error) return res.status(500).json({success: false, msg: 'There is an error in Server' ,  Error: error});
        if(result) return res.status(200).json({success: true, msg: "Data Update Succefully" , Data: result});
})

     
}

let GetTransferData = (req , res) => {

    const sql = `select * from tbltransfernew where BookingID = ?`;
    const id = req.params.id;

    connection.query(sql , [id] , (error , result) => {

        console.log(error)
        if(error) return res.status(500).json({success: false, msg: 'There is an error in Server' ,  Error: error});
        if(result) return res.status(200).json({success: true, msg: "Data Get Succefully" , Data: result});
    })
}

let CreatePlotTransfer = (req , res) => {

    const sql = `INSERT INTO tblplottransfer (RegNo, FirstName, FatherName, Gender, Address, CityName, CNIC,
    plotno, block, size, PlotPrice,PlotPriceRec,PlotPriceDue,ContactNo, DOB,BookingDate,RegistryDate,bname,
    bfatername, bgender, bname2,bfatername2,bgender2,baddress,bcity,bcnic,bcnic2,bcontact,bemail, bnomineename,
    bnomineerelation, bnomineecontact,psinst5, pamount5,bnomineecontact2,bnomineename2,bnomineerelation2,
    remarks1, remarks2,
    remarks3, remarks4, remarks5, Note,imagedata,SellerRelation , BuyerRelation,filestatus) 
    VALUES ( ?, ?, ?, ?, ?, ?, ?, ?, ?,
     ?, ?, ?, ?, ?, ?, ?, ?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,
     ?,?,?,?,?)`;

    // const imagefile = req.file.filename;

     //console.log(imagefile);

    const {regno,firstname,fathername,gender, address,cityname,cnic,plotno,block,plotsize,
       plotprice,plotpricerec,plotpricedue,contactno,dob, bookingdate,registrydate,
    bname,
    bfatername, bgender, bname2,bfatername2,bgender2,
    baddress,bcity,bcnic,bcnic2,bcontact,bemail, bnomineename,bnomineerelation, 
    bnomineecontact,psinst5, pamount5,bnomineecontact2,bnomineename2,bnomineerelation2,
remarks1, remarks2,
    remarks3, remarks4, remarks5, note,imagedata,relation , buyerrelation,filestatus} = req.body;

       connection.query(sql , [regno,firstname,fathername,gender, address,cityname,cnic,plotno,block,plotsize,
       plotprice,plotpricerec,plotpricedue,contactno,dob, bookingdate,registrydate,
    bname,
    bfatername, bgender, bname2,bfatername2,bgender2,
    baddress,bcity,bcnic,bcnic2,bcontact,bemail, bnomineename,bnomineerelation, 
    bnomineecontact,parseInt(psinst5), parseInt(pamount5),bnomineecontact2,bnomineename2,bnomineerelation2,
remarks1, remarks2,
    remarks3, remarks4, remarks5, note,imagedata,relation , buyerrelation,filestatus] , (error , result) => {

          console.log(error)
        if(error) return res.status(500).json({success: false, msg: 'There is an error in Server' ,  Error: error});
        if(result) return res.status(200).json({success: true, msg: "Data Created Succefully" , Data: result});

       })
}

let GetBuyerData = (req , res) => {

    const sql = `SELECT * FROM tblplottransfer 
    WHERE TransferID = (SELECT MAX(TransferID) FROM tblplottransfer)`;

    connection.query(sql , (error , result) => {

        console.log(error)
        if(error) return res.status(500).json({success: false, msg: 'There is an error in Server' ,  Error: error});
        if(result) return res.status(200).json({success: true, msg: "Data Get Succefully" , Data: result});
    })
}




module.exports = {GetBookingList , UpdateBookingList , GetTransferData , CreatePlotTransfer , GetBuyerData}