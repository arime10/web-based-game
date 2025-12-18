const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();
const port = 3000;

// Statik dosyaları sunmak için
app.use(express.static('public'));

// SQLite veritabanına bağlan
const db = new sqlite3.Database('identifier.sqlite', (err) => {
  if (err) {
    console.error('Veritabanına bağlanırken bir hata oluştu:', err.message);
  } else {
    console.log('SQLite veritabanına başarıyla bağlanıldı.');
  }
});

// Oyuncu isimlerini almak için bir API oluştur
app.get('/players', (req, res) => {
  const sqlQuery = `SELECT name FROM players`;
  db.all(sqlQuery, [], (err, rows) => {
    if (err) {
      res.status(500).send('Veritabanı hatası');
      return;
    }
    const players = rows.map(row => row.name); // Oyuncu isimlerini bir diziye aktar
    res.json(players); // JSON formatında frontend'e gönder
  });
});

// Sunucuyu başlat
app.listen(port, () => {
  console.log(`Sunucu http://localhost:${port} adresinde çalışıyor`);
});
