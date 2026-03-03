const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Blog App Is Running");
});

app.listen(port, () => {
  console.log(`Blog App Is Listening On Port ${port}`);
});
