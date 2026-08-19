const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Create uploads directory if it doesn't exist
const uploadDir = "uploads/";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(
      null,
      file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname)
    );
  },
});

// File filter - only images and PDFs
const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/jpg",
    "application/pdf",
  ];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPEG, PNG, JPG, and PDF files are allowed"), false);
  }
};

// Multer upload instance
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
  fileFilter: fileFilter,
});

// For multiple file uploads (all employee documents)
const uploadFields = upload.fields([
  { name: "addhardoc", maxCount: 1 },
  { name: "pandoc", maxCount: 1 },
  { name: "educationcertdoc1", maxCount: 1 },
  { name: "educationcertdoc2", maxCount: 1 },
  { name: "educationcertdoc3", maxCount: 1 },
]);

// For single file upload (if needed)
const uploadSingle = upload.single("file");

module.exports = {
  upload,
  uploadFields,
  uploadSingle,
};