const http = require("http");

const express = require("express");

const app = express();

const server = http.createServer(app);
const adminRoutes = require("./routes/admin");

const bodyParser = require("body-parser");

app.use(bodyParser.urlencoded({ extended: false }));

/////// middleware yekhdem mabin req w res

app.use(adminRoutes);

app.use((req, res, next) => {
  console.log("in the middleware !!");
  next(); ////// Allow the request to continue to the next middleware
});

app.use("/", (req, res, next) => {
  console.log("this always run");
  next();
});

app.use("/", (req, res) => {
  console.log("third middleware !!");
  res.send("<h1> Hello from express </h1>");
});

server.listen(3000);
