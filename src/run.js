// src/run.js
// --------------------------------------
// A tiny "runner" so you can quickly try each function locally.
// Uncomment ONE block at a time to see outputs in the console.
// Close the connection after the callback to exit cleanly.
// --------------------------------------
const mongoose = require("./db"); // ensures connection is created
const {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain,
} = require("./crud");

// Utility: close DB and exit
const doneAndExit = (err, data) => {
  if (err) console.error("❌ Error:", err);
  else console.log("✅ Result:", data);
  mongoose.connection.close(() => process.exit(0));
};

// ------------------------------
// 🔬 Try one function at a time:
// ------------------------------

// 1) Create and Save a single person
// createAndSavePerson(doneAndExit);

// 2) Create Many People
// const arrayOfPeople = [
//   { name: "Mary", age: 20, favoriteFoods: ["Rice", "Beans"] },
//   { name: "Mary", age: 32, favoriteFoods: ["Burritos"] },
//   { name: "John", age: 40, favoriteFoods: ["Burritos", "Pizza"] },
//   { name: "Asha", age: 28, favoriteFoods: ["Yam", "Plantain"] },
// ];
// createManyPeople(arrayOfPeople, doneAndExit);

// 3) Find by name
// findPeopleByName("Mary", doneAndExit);

// 4) Find one by favorite food
// findOneByFood("Burritos", doneAndExit);

// 5) Find by ID (paste a real _id from your DB)
// findPersonById("REPLACE_WITH_REAL_ID", doneAndExit);

// 6) Classic update: push "hamburger" then save
// findEditThenSave("REPLACE_WITH_REAL_ID", doneAndExit);

// 7) findOneAndUpdate: set age=20 where name matches
// findAndUpdate("John", doneAndExit);

// 8) Delete by ID
// removeById("REPLACE_WITH_REAL_ID", doneAndExit);

// 9) Delete many named "Mary" (returns summary JSON)
// removeManyPeople(doneAndExit);

// 10) Chain query helpers: burritos lovers, sort, limit, select
// queryChain(doneAndExit);
