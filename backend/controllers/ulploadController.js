 const singleUpload = (req, res, next) => {
  res.json({
    message: 'File uploaded successfully',
    file: {
      filename: req.file.filename,
      path: `/uploads/${req.file.filename}`
    }
  });
};
const multipleUpload =  (req, res, next) => {
  const files = req.files.map(file => ({
    filename: file.filename,
    path: `/uploads/${file.filename}`
  }));

  res.json({
    message: 'Files uploaded successfully',
    files
  });
};

module.exports = {
  singleUpload,
  multipleUpload
};