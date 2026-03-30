const express = require('express');
const app = express();
const port = 3000;
const path = require('path');
const multer = require('multer');
const cors = require('cors');
const { getDb, run, all, get } = require('./db/config');
const { initializeDatabase } = require('./db/init');
const { addCategory, getCategories } = require('./db/categories');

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
  res.json({ path: req.file.filename });
});

app.get('/categories', async (req, res) => {
  const categories = await getCategories();
  console.log('categories', categories);
  res.json({ categories });
});

app.post('/category/add', async (req, res) => {
  console.log('req.body', req.body);
  const result = await addCategory(req.body);
  res.json({ success: true, insertId: 5 });
});

app.listen(port, () => {
  // getCategories();
  // addCategory({ name: 'Tv', order: 2 });
  console.log(`Example app listening nicely on port ${port}`);
});
