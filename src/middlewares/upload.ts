import multer from "multer";

// Agora usamos memória em vez de salvar em disco
const storage = multer.memoryStorage();

const upload = multer({ storage });

export default upload;
