require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db');
const feedbackRoutes = require('./routes/feedbackRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(cors());
app.use(express.json({ limit: '6mb' })); // signature can be large

app.use('/api', feedbackRoutes);
app.use(errorHandler);

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log('DB connected');
    await sequelize.sync(); // for dev: create table if not exists
    const port = process.env.PORT || 5000;
    app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
  } catch (err) {
    console.error('Unable to start:', err);
    process.exit(1);
  }
};

start();
