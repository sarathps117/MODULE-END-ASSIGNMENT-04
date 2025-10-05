require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/crmdb');

app.use('/api/auth', require('./app/routes/auth'));
app.use('/api/customers', require('./app/routes/customers'));

app.get('/', (req, res) => res.send('CRM Backend running'));

app.listen(PORT, () => console.log(`Server started on ${PORT}`));
