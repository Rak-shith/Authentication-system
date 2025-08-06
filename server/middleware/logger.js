const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const log = `[${timestamp}] ${req.method} ${req.originalUrl}`;
  console.log(log);
  next(); // Move to the next middleware or route
};

module.exports = logger