// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("sample_airbnb");
db.listingsAndReviews.createIndex({ property_type: 1})
/*
db.listingsAndReviews.find(
  { 
    property_type: "House", 
    accommodates: { $gt: 5 } 
  },
  { 
    _id: 0, 
    name: 1, 
    property_type: 1, 
    beds: 1 
  }
)/*
db.listingsAndReviews.find(
  {
    price: { $gte: 100, $lte: 150 }
  },
  { 
    _id: 0, 
    name: 1, 
    price: 1, 
  }
)/*
db.listingsAndReviews.aggregate([
  {
    $group: {
      _id: "$property_type",
      nombreDeProprietes: { $sum: 1 },
      prixMinimum: { $min: "$price" },
      prixMaximum: { $max: "$price" },
      prixMoyen: { $avg: "$price" }
    }
  }
])
*/
db.listingsAndReviews.find(
  { property_type: "House", accommodates: { $gt: 5 } }
).explain("executionStats")