const express = require('express');
const pool = require('../db');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, title, content, created_at, updated_at FROM notes WHERE user_id = $1 ORDER BY updated_at DESC',
      [req.userId]
    );
    res.json({ notes: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'เกิดข้อผิดพลาดที่เซิร์ฟเวอร์' });
  }
});

router.post('/', async (req, res) => {
  const { title, content } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ message: 'กรุณาใส่หัวข้อโน้ต' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO notes (user_id, title, content) VALUES ($1, $2, $3) RETURNING id, title, content, created_at, updated_at',
      [req.userId, title.trim(), content || '']
    );
    res.status(201).json({ note: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'เกิดข้อผิดพลาดที่เซิร์ฟเวอร์' });
  }
});

router.get('/:id', async (req, res) => {
    const noteId = Number(req.params.id);
    if (!Number.isInteger(noteId)) {
      return res.status(400).json({ message: 'id ไม่ถูกต้อง' });
    }
  
    try {
      const result = await pool.query(
        'SELECT id, title, content, created_at, updated_at FROM notes WHERE id = $1 AND user_id = $2',
        [noteId, req.userId]
      );
      if (!result.rows[0]) {
        return res.status(404).json({ message: 'ไม่พบโน้ต' });
      }
      res.json({ note: result.rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'เกิดข้อผิดพลาดที่เซิร์ฟเวอร์' });
    }
  });
  
  router.put('/:id', async (req, res) => {
    const noteId = Number(req.params.id);
    const { title, content } = req.body;
  
    if (!Number.isInteger(noteId)) {
      return res.status(400).json({ message: 'id ไม่ถูกต้อง' });
    }
    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'กรุณาใส่หัวข้อโน้ต' });
    }
  
    try {
      const result = await pool.query(
        'UPDATE notes SET title = $1, content = $2, updated_at = NOW() WHERE id = $3 AND user_id = $4 RETURNING id, title, content, created_at, updated_at',
        [title.trim(), content || '', noteId, req.userId]
      );
      if (!result.rows[0]) {
        return res.status(404).json({ message: 'ไม่พบโน้ต' });
      }
      res.json({ note: result.rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'เกิดข้อผิดพลาดที่เซิร์ฟเวอร์' });
    }
  });
  
  router.delete('/:id', async (req, res) => {
    const noteId = Number(req.params.id);
    if (!Number.isInteger(noteId)) {
      return res.status(400).json({ message: 'id ไม่ถูกต้อง' });
    }
  
    try {
      const result = await pool.query(
        'DELETE FROM notes WHERE id = $1 AND user_id = $2 RETURNING id',
        [noteId, req.userId]
      );
      if (!result.rows[0]) {
        return res.status(404).json({ message: 'ไม่พบโน้ต' });
      }
      res.json({ message: 'ลบโน้ตแล้ว', id: result.rows[0].id });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'เกิดข้อผิดพลาดที่เซิร์ฟเวอร์' });
    }
  });

module.exports = router;