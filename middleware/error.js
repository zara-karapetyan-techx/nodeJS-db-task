const { HttpError } = require("../utils/http-errors");

function notFound(req, res, next) {
  next(
    new HttpError(
      404,
      "NotFound",
      `Route ${req.method} ${req.originalUrl} not found`
    )
  );
}

function errorHandler(err, req, res, next) {
  if (err instanceof HttpError) {
    return res
      .status(err.status)
      .json({ error: err.name, message: err.message });
  }
  console.error(err);
  res
    .status(500)
    .json({ error: "InternalServerError", message: "Something went wrong" });
}

module.exports = { notFound, errorHandler };
