exports.success = (res, data, message = 'Success') => {
  res.json({ success: true, message, data });
};

exports.error = (res, error, status = 500) => {
  res.status(status).json({ success: false, error: error.message || error });
};
