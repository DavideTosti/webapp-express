//setup storage

import multer from "multer";

const salvataggio = multer.diskStorage({
  destination: "./public/uploadsImmagini",

  filename: (req, file, cb) => {
    const nomeUnivovo = `${Date.now()}-${file.originalname}`;
    cb(null, nomeUnivovo);
  },
});

//upload

const upload = multer({
  storage: salvataggio,
});

export default upload;
