// src/crud.js
// --------------------------------------
// All required checkpoint operations implemented with Node-style callbacks.
// Each function accepts a `done(err, data)` callback.
// --------------------------------------
const Person = require("./models/person");

// 1) Create and Save a Record of a Model
const createAndSavePerson = (done) => {
  // Create a document instance using the Person constructor
  const person = new Person({
    name: "John Doe",
    age: 25,
    favoriteFoods: ["Pizza", "Pasta"],
  });

  // Save and return via callback
  person.save((err, data) => {
    if (err) return done(err);
    console.log("✅ Person saved:", data);
    return done(null, data);
  });
};

// 2) Create Many Records with model.create()
const createManyPeople = (arrayOfPeople, done) => {
  // arrayOfPeople example: [{ name: "Mary", age: 20, favoriteFoods: ["Rice"] }, ...]
  Person.create(arrayOfPeople, (err, data) => {
    if (err) return done(err);
    console.log("✅ People created:", data.length);
    return done(null, data);
  });
};

// 3) Use model.find() to Search Your Database (by name)
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

// 4) Use model.findOne() to Return a Single Matching Document (by food)
const findOneByFood = (food, done) => {
  // Matches any doc where favoriteFoods contains `food`
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

// 5) Use model.findById() to Search By _id
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

// 6) Classic Update (Find, Edit, then Save)
const findEditThenSave = (personId, done) => {
  Person.findById(personId, (err, person) => {
    if (err) return done(err);
    if (!person) return done(new Error("Person not found"));

    // Add "hamburger" to favoriteFoods
    person.favoriteFoods.push("hamburger");

    // If favoriteFoods was a Mixed type, you'd markModified('favoriteFoods') here.
    person.save((saveErr, updatedPerson) => {
      if (saveErr) return done(saveErr);
      return done(null, updatedPerson);
    });
  });
};

// 7) New Update (findOneAndUpdate): set age=20 by name
const findAndUpdate = (personName, done) => {
  const ageToSet = 20;
  Person.findOneAndUpdate(
    { name: personName },
    { age: ageToSet },
    { new: true }, // return the updated document
    (err, updatedDoc) => {
      if (err) return done(err);
      return done(null, updatedDoc);
    }
  );
};

// 8) Delete One Document Using findByIdAndRemove
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, removedDoc) => {
    if (err) return done(err);
    return done(null, removedDoc);
  });
};

// 9) Delete Many Documents with model.remove()
// Note: remove() is deprecated in modern Mongoose, but used here to match the checkpoint.
const removeManyPeople = (done) => {
  Person.remove({ name: "Mary" }, (err, result) => {
    if (err) return done(err);
    // result is a JSON outcome object, not the deleted docs
    return done(null, result);
  });

  // If your environment complains about remove(), you can use:
  // Person.deleteMany({ name: "Mary" }, done);
};

// 10) Chain Search Query Helpers
const queryChain = (done) => {
  Person.find({ favoriteFoods: "burritos" }) // find who likes burritos
    .sort({ name: 1 })                      // sort by name ASC
    .limit(2)                               // limit to 2 results
    .select("-age")                         // hide the 'age' field
    .exec((err, data) => {
      if (err) return done(err);
      return done(null, data);
    });
};

module.exports = {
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
};
