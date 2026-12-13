// MongoDB Library Management System
// Run this file in mongosh using: load("FULL_PATH/library_commands.js")

use("libraryDB");

// Create collection only if it does not already exist
if (!db.getCollectionNames().includes("books")) {
  db.createCollection("books");
}

// Insert sample books only if collection is empty (avoids duplicates)
if (db.books.countDocuments() === 0) {
  db.books.insertMany([
    {
      title: "Java Programming",
      author: "James",
      category: "Programming",
      price: 450,
      status: "available"
    },
    {
      title: "Python Basics",
      author: "John",
      category: "Programming",
      price: 350,
      status: "available"
    },
    {
      title: "Database Systems",
      author: "David",
      category: "Database",
      price: 500,
      status: "issued"
    }
  ]);
}

// Read/search operations
db.books.find();
db.books.find({ category: "Programming" });
db.books.find({ price: { $gt: 400 } });

// Update operation
db.books.updateOne(
  { title: "Java Programming" },
  { $set: { status: "issued" } }
);

// Delete one book (practice)
// Uncomment only if you want to remove Python Basics:
// db.books.deleteOne({ title: "Python Basics" });

// Final records
db.books.find();
