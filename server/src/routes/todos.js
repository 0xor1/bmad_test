import { Router } from 'express';
import { createTodo, getAllTodos, updateTodo, deleteTodo } from '../db/queries.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const todos = await getAllTodos();
    res.json({ data: todos });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { description } = req.body;

    if (!description || !description.trim()) {
      const err = new Error('Description is required');
      err.statusCode = 400;
      err.code = 'VALIDATION_ERROR';
      throw err;
    }

    const todo = await createTodo(description.trim());
    res.status(201).json({ data: todo });
  } catch (err) {
    next(err);
  }
});

router.patch('/:id', async (req, res, next) => {
  try {
    const { completed } = req.body;

    if (typeof completed !== 'boolean') {
      const err = new Error('Completed must be a boolean');
      err.statusCode = 400;
      err.code = 'VALIDATION_ERROR';
      throw err;
    }

    const todo = await updateTodo(req.params.id, completed);

    if (!todo) {
      const err = new Error('Todo not found');
      err.statusCode = 404;
      err.code = 'NOT_FOUND';
      throw err;
    }

    res.json({ data: todo });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await deleteTodo(req.params.id);

    if (!deleted) {
      const err = new Error('Todo not found');
      err.statusCode = 404;
      err.code = 'NOT_FOUND';
      throw err;
    }

    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

export default router;
