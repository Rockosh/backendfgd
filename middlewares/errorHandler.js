export const errorHandler = (err, req, res, next) => {
  console.error(err.stack); // логируем ошибку в консоль для дебага

  res.status(err.status || 500).json({
    success: false,
    statusCode: err.status || 500,
    message: err.message || "Internal Server Error",
  });
};
