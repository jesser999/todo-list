 const app = require("./server/src/app")
require("./databaseM/index")
// require("./databaseS/index")

 let port = 1128;

app.listen(port, function () {
  console.log(`listening on port ${port}`);
});