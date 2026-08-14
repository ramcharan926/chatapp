import multer from "multer";
//Multer filters/rejects unwanted files based on type and size before they are processed by the application
//Multer is an Express middleware used to handle multipart/form-data file uploads and make uploaded files available through req.file or req.files.
const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25mb

export const upload = multer({
  storage: multer.memoryStorage(),
  //Don't save the uploaded file to a folder on the server. Keep it temporarily in memory."
  limits: { fileSize: MAX_FILE_SIZE },
  fileFilter: (req, file, cb) => {
    const isImage = file.mimetype.startsWith("image/");
    const isVideo = file.mimetype.startsWith("video/");
  //reject the files other than image and video
    if (!isImage && !isVideo) {
      cb(new Error("Only image and video uploads are allowed"));
      return;
    }

    cb(null, true);
  },
});
