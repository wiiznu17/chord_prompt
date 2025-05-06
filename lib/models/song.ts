import { DataTypes } from 'sequelize';
import { sequelize } from '../db';

export const Song = sequelize.define(
  'Song',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true, // Automatically increment the ID
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true, // Ensures the title is not empty
      },
    },
    artist: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: true, // Ensures the slug is not empty
      },
    },
    isNew: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    genre: {
      type: DataTypes.JSON, // Use JSON for arrays in MySQL
      allowNull: false,
    },
    decade: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  { timestamps: false } // Disable createdAt and updatedAt fields
);