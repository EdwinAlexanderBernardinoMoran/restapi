import { Router } from 'express';
import pool from '../database/conections.database.js';

const router = Router();

router.get('/users', async (req, res) => {
    const result = await pool.query('SELECT * FROM users');
    res.json(result.rows);
})

router.get('/users/:id', async (req, res) => {

    const { id } = req.params;
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);

    if (result.rowCount === 0) {
        return res.status(404).json({ message: 'User not found' });
    }
    res.json(result.rows[0]);
})

router.post('/users', (req, res) => {
    res.send('Create a user');
})

router.put('/users/:id', (req, res) => {
    res.send(`Update user with ID ${req.params.id}`);
})

router.delete('/users/:id', async (req, res) => {
    const { id } = req.params;
    const {rows, rowCount} = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);

    if (rowCount === 0) {
        return res.status(404).json({ message: 'User not found' });
    }
    res.status(204).send();
})

export default router;