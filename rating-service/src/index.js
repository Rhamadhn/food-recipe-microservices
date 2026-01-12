const express = require('express');
const cors = require('cors');
const db = require('./db');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;

app.post('/ratings', async (req, res) => {
    const { resep_id, rating, comment } = req.body;

    if (!resep_id || !rating || !comment) {
        return res.status(400).json({ error: 'Semua field wajib diisi' });
    }
    if (rating < 1 || rating > 5) {
        return res.status(400).json({ error: 'Rating harus angka 1 sampai 5' });
    }

    try {
        const [result] = await db.query(
            'INSERT INTO ratings (resep_id, rating, comment) VALUES (?, ?, ?)',
            [resep_id, rating, comment]
        );
        res.status(201).json({
            message: 'Rating berhasil ditambahkan',
            data: { id: result.insertId, resep_id, rating, comment }
        });
    } catch (err) {
        res.status(500).json({ error: 'Gagal menyimpan rating', detail: err.message });
    }
});

app.get('/ratings/:resep_id', async (req, res) => {
    const { resep_id } = req.params;

    try {
        const [rows] = await db.query('SELECT * FROM ratings WHERE resep_id = ?', [resep_id]);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Gagal mengambil data rating', detail: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Rating Service running on port ${PORT}`);
});