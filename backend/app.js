const express = require('express');
const app = express();
const port = 3000;
const path = require('path');
const multer = require('multer');
const cors = require('cors');
const { getDb, run, all, get } = require('./db/config');
const { initializeDatabase } = require('./db/init');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, 'public'));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    const fileName = `${file.fieldname}-${uniqueSuffix}${ext}`;
    console.log('fileName', fileName);
    cb(null, fileName);
  },
});

const filestore = multer({
  storage,
});

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json({ limit: '25mb' })); // support JSON payloads with image base64 data
app.use(cors());

app.post('/upload-image', filestore.single('image'), (req, res) => {
  console.log('file:', req.file);
  console.log('body:', req.body);
  res.json({ path: req.file.filename });
});

app.listen(port, async () => {
  console.log(`Example app listening nicely on port ${port}`);

  // Initialize database on startup
  try {
    await initializeDatabase();
    console.log('✓ Database ready for use');
  } catch (error) {
    console.error('Failed to initialize database:', error.message);
  }
});
