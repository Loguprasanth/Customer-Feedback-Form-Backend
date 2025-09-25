const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Feedback = sequelize.define('Feedback', {
  fullName: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false },
  phone: { type: DataTypes.STRING, allowNull: false },
  purchaseDate: { type: DataTypes.DATEONLY, allowNull: false },
  products: { type: DataTypes.JSON, allowNull: false },
  feedbackText: { type: DataTypes.TEXT, allowNull: true },
  qualityRating: { type: DataTypes.INTEGER, allowNull: false },
  staffRating: { type: DataTypes.INTEGER, allowNull: false },
  overallRating: { type: DataTypes.INTEGER, allowNull: false },
  signature: { type: DataTypes.TEXT('long'), allowNull: false } // base64
}, {
  tableName: 'feedbacks',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

module.exports = Feedback;
