const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const app = express();

// This creates your database file automatically
const db = new sqlite3.Database('./study_stream.db');
db.run("CREATE TABLE IF NOT EXISTS resources (id INTEGER PRIMARY KEY, title TEXT, url TEXT, category TEXT)");

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/api/resources', (req, res) => {
    db.all("SELECT * FROM resources ORDER BY id DESC", [], (err, rows) => res.json(rows));
});

app.post('/add-resource', (req, res) => {
    const { title, url, category } = req.body;
    db.run("INSERT INTO resources (title, url, category) VALUES (?, ?, ?)", [title, url, category], () => res.redirect('/'));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`🚀 Success! Site is live at http://localhost:${PORT}`));
