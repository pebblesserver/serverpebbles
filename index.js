const express = require('express');
const app = express();
const dotenv = require('dotenv');
const cors = require('cors');
const connection = require('./APP/Config/db');
const path = require('path')

// Load env variables
dotenv.config();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// Import routes
const LedgerRoutes = require('./APP/Routes/Admin/LedgerRoutes');
const ClientRoutes = require('./APP/Routes/Admin/ClientsRoutes');
const NomineeRoutes = require('./APP/Routes/Admin/NomineeRoutes');
const PlotRoutes = require('./APP/Routes/Admin/PlotRoutes');
const BookingRoutes = require('./APP/Routes/Admin/BookingRoutes');
const UserRouter = require('./APP/Routes/Admin/UserRouter');



// Use routes with prefix
app.use('/api/admin/billing', LedgerRoutes);
app.use('/api/admin/clients' , ClientRoutes);
app.use('/api/admin/nominee' , NomineeRoutes);
app.use('/api/admin/plots' , PlotRoutes);
app.use('/api/admin/booking' , BookingRoutes);
app.use('/api/admin/users' , UserRouter);

// app.use(express.static(path.join(__dirname, '../Admin/dist')));

// app.use((req, res) => {
//     res.sendFile(path.join(__dirname, '../Admin/dist/index.html'));
// });

// Start server
app.listen(process.env.PORT || 5000, (error) => {
    if (error) throw error;
    console.log(`Server Running on ${process.env.PORT}`);
});
