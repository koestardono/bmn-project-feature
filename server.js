const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();


app.use(express.static(path.join(__dirname, 'dist/bmn-project/browser')));

app.get('/', function (req, res) {
  res.sendFile(path.join(__dirname, 'dist/bmn-project/browser', 'index.html'));
});

const port = 4000;
const host = 'localhost';

// Middleware
app.use(express.json());
// app.use(bodyParser.json())
// MySQL Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'bmn'
  // database: 'kepegawaian'
});

// Connect to MySQL
db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL: ' + err.stack);
    return;
  }
  console.log('Connected to MySQL as ID ' + db.threadId);
});

// Routes
app.get('/api/users', (req, res) => {
  res.set('Access-Control-Allow-Origin', 'http://localhost:4200');
  db.query('SELECT * FROM pegawai', (err, results) => {
    if (err) {
      console.error('Error executing query: ' + err.stack);
      res.status(500).send('Error fetching users');
      return;
    }
    res.json(results);
  });
});

app.post('/api/addUser', (req, res) => {
  res.set('Access-Control-Allow-Origin', 'http://localhost:4200');

  const { nama, nip, jabatan, golongan } = req.body;
  const sql = 'INSERT INTO pegawai (nama, nip, jabatan, golongan) VALUES (?, ?, ?, ?)'
  const values = [nama, nip, jabatan, golongan]
  db.query(sql, values, 
    (err, results) => {
    if (err) {
      console.error('Error executing query: ' + err.stack);
      res.status(500).send('Error fetching users');
      return;
    }
    res.json(results);
  });
});

// app.post('/api/findDetailUser', (req, res) => {
//   res.set('Access-Control-Allow-Origin', 'http://localhost:4200');
//   const { id } = req.body;
//   const sql = 'SELECT * FROM pegawai WHERE id ='+id
//   db.query(sql, (err, results) => {
//     if (err) {
//       console.error('Error executing query: ' + err.stack);
//       res.status(500).send('Error fetching users');
//       return;
//     }
//     res.json(results);
//   });
// });

app.get('/api/findDetailUser/:id', (req, res) => {
  res.set('Access-Control-Allow-Origin', 'http://localhost:4200');
  const userId = req.params.id
  const sql = 'SELECT * FROM pegawai WHERE id = ?'
  db.query(sql, userId, (err, results) => {
    if (err) {
      console.error('Error executing query: ' + err.stack);
      res.status(500).send('Error fetching users');
      return;
    }
    res.json(results);
  });
});

// Barang
app.get('/api/listBarang', (req, res) => {
  res.set('Access-Control-Allow-Origin', 'http://localhost:4200');
  db.query('SELECT * FROM barang WHERE status = 1', (err, results) => {
    if (err) {
      console.error('Error executing query: ' + err.stack);
      res.status(500).send('Error fetching users');
      return;
    }
    res.json(results);
  });
});

app.post('/api/addBarang', (req, res) => {
  res.set('Access-Control-Allow-Origin', 'http://localhost:4200');

  const { kodeBarang, namaBarang, jenisBarang, jumlah } = req.body;
  const sql = 'INSERT INTO barang (kode_barang, nama_barang, jenis_barang, jumlah) VALUES (?, ?, ?, ?)'
  const values = [kodeBarang, namaBarang, jenisBarang, jumlah]
  db.query(sql, values, 
    (err, results) => {
    if (err) {
      console.error('Error executing query: ' + err.stack);
      res.status(500).send('Error fetching users');
      return;
    }
    res.json(results);
  });
});

app.get('/api/findDetailBarang/:id', (req, res) => {
  res.set('Access-Control-Allow-Origin', 'http://localhost:4200');
  const userId = req.params.id
  const sql = 'SELECT * FROM barang WHERE id = ?'
  db.query(sql, userId, (err, results) => {
    if (err) {
      console.error('Error executing query: ' + err.stack);
      res.status(500).send('Error fetching users');
      return;
    }
    res.json(results);
  });
});

app.put('/api/updateBarang', (req, res) => {
  res.set('Access-Control-Allow-Origin', 'http://localhost:4200');

  const { id, namaBarang, jenisBarang, jumlah } = req.body;
  db.query('UPDATE barang SET nama_barang= ?, jenis_barang= ?, jumlah= ? WHERE id= ?', [namaBarang, jenisBarang, jumlah, id],
    (err, results) => {
    if (err) {
      console.error('Error executing query: ' + err.stack);
      res.status(500).send('Error fetching users');
      return;
    }
    res.json(results);
  });
});

app.get('/api/deleteBarang/:id', (req, res) => {
  res.set('Access-Control-Allow-Origin', 'http://localhost:4200');

  const barangId = req.params.id
  db.query('UPDATE barang SET status= 0 WHERE id= ?', [barangId],
    (err, results) => {
    if (err) {
      console.error('Error executing query: ' + err.stack);
      res.status(500).send('Error fetching users');
      return;
    }
    res.json(results);
  });
});

app.options('/api', (req, res) => {
    res.header('Access-Control-Allow-Origin', 'http://localhost:4200');
    res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.sendStatus(200);
});

app.listen(port, () => {
  console.log(`Server running at http://${host}:${port}`);
})

