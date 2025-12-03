// src/middlewares/error.js
export default function errorHandler(err, req, res, next) {
  console.error(err); // log error ไว้ใน console
  const status = err.status || 500;
  res.status(status).json({
    error: {
      message: err.message || 'Internal Server Error',
      code: status,
    },
  });
}
