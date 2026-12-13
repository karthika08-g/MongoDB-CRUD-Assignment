// MongoDB Student Database Assignment
// Run this file in mongosh using: load("FULL_PATH/student_commands.js")

use("studentDB");

// Create collection only if it does not already exist
if (!db.getCollectionNames().includes("students")) {
  db.createCollection("students");
}

// Insert sample documents only if collection is empty (avoids duplicates)
if (db.students.countDocuments() === 0) {
  db.students.insertOne({
    name: "Karthika",
    age: 19,
    course: "MERN Stack",
    status: "ongoing"
  });

  db.students.insertMany([
    { name: "Arun", age: 21, course: "MERN Stack", status: "ongoing" },
    { name: "Priya", age: 20, course: "Python", status: "completed" },
    { name: "Divya", age: 22, course: "MERN Stack", status: "ongoing" }
  ]);
}

// Read operations
db.students.find();
db.students.find({ course: "MERN Stack" });

// Update operations
db.students.updateOne(
  { name: "Karthika" },
  { $set: { status: "completed" } }
);

db.students.updateMany(
  { course: "MERN Stack" },
  { $set: { status: "completed" } }
);

// Query operators
db.students.find({ age: { $gt: 20 } });
db.students.find({ age: { $lt: 21 } });
db.students.find({ course: { $in: ["MERN Stack", "Python"] } });
db.students.find({
  $and: [{ age: { $gt: 18 } }, { status: "completed" }]
});
db.students.find({
  $or: [{ course: "Python" }, { status: "completed" }]
});
db.students.find({ course: { $exists: true } });

// Delete one document (practice)
// Uncomment only if you want to remove Arun:
// db.students.deleteOne({ name: "Arun" });

// Delete all documents (practice only; intentionally disabled)
// db.students.deleteMany({});
