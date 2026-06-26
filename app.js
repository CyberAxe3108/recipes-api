const express = require("express");
const app = express();
const apiRouter = require("./api/index.js");
const morgan = require("morgan")
const cors = require("cors")



// function logger(req, res, next) {
//   console.log(req.method, req.originalUrl);
//   next();
// }

function errorHandler(err, req, res, next) {
  console.error(err);
  res.sendStatus(500);
}

app.use(express.json());
app.use(morgan("dev"))
// app.use((req, res, next) => {
//   res.header("Access-Control-Allow-Origin", "*");
//   next();
// });
app.use(cors());
// app.use(logger);
app.use("/api", apiRouter);
app.use(errorHandler);



app.listen(8080, () => console.log("Server running on port 8080"));