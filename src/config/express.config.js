const express = require("express");

const app = express();

app.use(
  express.json({
    limit: "10mb",
  }),
);
app.use(express.urlencoded());

app.router("/api/v1");

//global error handling
app.use((err, req, res, next) => {
  let code = err.code || 500;
  let message = err.message || "Internal server error....";
  let status = err.status || "SERVER_ERROR";
  let detail = err.detail || null;

  res.statu(code).json({
    error: detail,
    message: message,
    status: status,
  });
});

module.exports = app;
