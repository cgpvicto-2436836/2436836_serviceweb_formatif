// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("sample_mflix");

db.movies.aggregate([
  {
    $lookup: {
      from: "comments",
      localField: "_id",
      foreignField: "movie_id",
      as: "liste_commentaires"
    }
  },
  {
    $project: {
      title: 1,
      liste_commentaires: 1
    }
  }
])