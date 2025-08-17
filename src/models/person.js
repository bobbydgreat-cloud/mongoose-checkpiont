// src/models/person.js
// --------------------------------------
// Person model with the required prototype:
// - name: String [required]
// - age: Number
// - favoriteFoods: Array of strings
// You can add small validators (e.g., min on age).
// --------------------------------------
const mongoose = require("../db");
const { Schema } = mongoose;

const personSchema = new Schema(
  {
    name: { type: String, required: true, trim: true }, // required string
    age: { type: Number, min: 0 }, // optional number with a simple validator
    favoriteFoods: { type: [String], default: [] }, // array of strings
  },
  { timestamps: true } // not required, but helpful (createdAt/updatedAt)
);

const Person = mongoose.model("Person", personSchema);
module.exports = Person;
