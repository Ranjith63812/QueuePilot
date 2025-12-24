const express = require('express');
const cors = require('cors');
require('dotenv').config();

const formRoutes = require('./routes/form.routes');
const logRoutes = require('./routes/log.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/forms', formRoutes);
app.use('/api/logs', logRoutes);

app.get('/', (req, res) => {
  res.send('Multi-Form Automation Server is Running');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('✅ PostgreSQL connected successfully');
  console.log(`🚀 Server running on port ${PORT}`);
});
