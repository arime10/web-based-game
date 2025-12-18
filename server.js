const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const app = express();
const port = 3000;

app.use(express.static(__dirname));  

const db1 = new sqlite3.Database('identifier.sqlite', (err) => {
  if (err) {
    console.error('Veritabanına bağlanırken bir hata oluştu:', err.message);
  } else {
    console.log('identifier.sqlite veritabanına başarıyla bağlanıldı.');
  }
});

const db2 = new sqlite3.Database('lower.sqlite', (err) => {
  if (err) {
    console.error('Veritabanına bağlanırken bir hata oluştu:', err.message);
  } else {
    console.log('players_stats.sqlite veritabanına başarıyla bağlanıldı.');
  }
});
const db3 = new sqlite3.Database('fcmod.sqlite', (err) => {
  if (err) {
    console.error('Veritabanına bağlanırken bir hata oluştu:', err.message);
  } else {
    console.log('fcmod.sqlite veritabanına başarıyla bağlanıldı.');
  }
});
const db4 = new sqlite3.Database('fullPlayers.sqlite', (err) => {
  if (err) {
    console.error('Veritabanına bağlanırken bir hata oluştu:', err.message);
  } else {
    console.log('fullPlayers.sqlite veritabanına başarıyla bağlanıldı.');
  }
});

app.get('/players', (req, res) => {
  const sqlQuery = `SELECT name FROM players`;  
  db1.all(sqlQuery, [], (err, rows) => {
    if (err) {
      res.status(500).send('Veritabanı hatası');
      return;
    }
    const players = rows.map(row => row.name); 
    res.json(players); 
  });
});

app.get('/gamers', (req, res) => {
  const sqlQuery = `SELECT name, PAC, SHO, PAS, DRI, DEF, PHY FROM gamers`;  
  db2.all(sqlQuery, [], (err, rows) => {
    if (err) {
      res.status(500).send('Veritabanı hatası');
      return;
    }
    res.json(rows); 
  });
});

app.get('/footballers', (req, res) => {
  const sqlQuery = `SELECT id, name, team_id, nationality_id, ballondor, topscorer, champions FROM Footballers`;  
  db3.all(sqlQuery, [], (err, rows) => {
    if (err) {
      res.status(500).send('Veritabanı hatası');
      return;
    }
    res.json(rows); 
  });
});

app.get('/allPlayers', (req, res) => {
  const sqlQuery = `SELECT  *  FROM allPlayers`;  
  db4.all(sqlQuery, [], (err, rows) => {
    if (err) {
      res.status(500).send('Veritabanı hatası');
      return;
    }
    res.json(rows); 
  });
});


app.listen(port, () => {
  console.log(`Sunucu http://localhost:${port} adresinde çalışıyor`);
});
