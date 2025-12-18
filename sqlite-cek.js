const sqlite3 = require('sqlite3').verbose();

// Veritabanı dosyasının tam yolunu kullanın
const db = new sqlite3.Database('identifier.sqlite', (err) => {
  if (err) {
    console.error('Veritabanına bağlanırken bir hata oluştu:', err.message);
  } else {
    console.log('SQLite veritabanına başarıyla bağlanıldı.');
  }
});

// Verileri çekme
const sqlQuery = `SELECT * FROM players`;

db.all(sqlQuery, [], (err, rows) => {
  if (err) {
    console.error('Verileri çekerken bir hata oluştu:', err.message);
  } else {
    console.log('Tablodan çekilen veriler:', rows);
    rows.forEach((row) => {
      console.log(`ID: ${row.id}, Name: ${row.name}`);
    });
  }
});

// Veritabanı bağlantısını kapatma
db.close((err) => {
  if (err) {
    console.error('Veritabanı kapatılırken bir hata oluştu:', err.message);
  } else {
    console.log('SQLite veritabanı bağlantısı kapatıldı.');
  }
});
