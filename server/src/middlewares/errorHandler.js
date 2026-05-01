function errorHandler(err, req, res, next) {
  const status = Number(err.status || 500);
  const message = status >= 500 ? "Internal Server Error" : (err.message || "Request failed");
  const details = err.details;

  if (status >= 500) {
    // eslint-disable-next-line no-console
    console.error(err);
  }

  return res.status(status).json({ message, details });
}

module.exports = { errorHandler };
