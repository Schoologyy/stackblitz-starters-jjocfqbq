const express = require("express");
const request = require("request");
const app = express();

app.get("/proxy", (req, res) => {
  const url = req.query.url;
  if (!url) {
    return res.status(400).send("Please provide a ?url= parameter");
  }

  request(url)
    .on("error", (err) => {
      res.status(500).send("Error fetching the URL: " + err.message);
    })
    .pipe(res);
});

app.get("/", (req, res) => {
  res.send("✅ Proxy server is running! Use /proxy?url=...");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Proxy server running on port ${PORT}`);
});

