import { Router } from 'express';

const router = Router();

router.get('/users', (req, res) => {
    res.send('Get all users');
})

router.get('/users/:id', (req, res) => {
    res.send(`Get user with ID ${req.params.id}`);
})

router.post('/users', (req, res) => {
    res.send('Create a user');
})

router.put('/users/:id', (req, res) => {
    res.send(`Update user with ID ${req.params.id}`);
})

router.delete('/users/:id', (req, res) => {
    res.send(`Delete user with ID ${req.params.id}`);
})

export default router;