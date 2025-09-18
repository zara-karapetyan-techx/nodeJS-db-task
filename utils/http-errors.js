class HttpError extends Error {
  constructor(status, name, message) {
    super(message);
    this.status = status;
    this.name = name;
  }
}
class BadRequest extends HttpError {
  constructor(msg) {
    super(400, "BadRequest", msg);
  }
}
class NotFound extends HttpError {
  constructor(msg) {
    super(404, "NotFound", msg);
  }
}
class Conflict extends HttpError {
  constructor(msg) {
    super(409, "Conflict", msg);
  }
}

module.exports = { HttpError, BadRequest, NotFound, Conflict };
