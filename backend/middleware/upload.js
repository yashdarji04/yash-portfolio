const multer = require('multer');
const path = require('path');

const ALLOWED_IMAGE_EXT = new Set(['jpeg', 'jpg', 'png', 'gif', 'webp']);
const ALLOWED_IMAGE_MIME = new Set([
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
]);

const ALLOWED_DOC_EXT = new Set(['pdf']);
const ALLOWED_DOC_MIME = new Set(['application/pdf']);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + ext);
  },
});

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase().slice(1);
  const mime = (file.mimetype || '').toLowerCase();

  const isValidImage = ALLOWED_IMAGE_EXT.has(ext) && ALLOWED_IMAGE_MIME.has(mime);
  const isValidPdf = ALLOWED_DOC_EXT.has(ext) && ALLOWED_DOC_MIME.has(mime);

  if (isValidImage || isValidPdf) {
    cb(null, true);
  } else {
    cb(new Error('Only raster images (jpeg, jpg, png, webp, gif) and PDF files are allowed'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

module.exports = upload;
