const pool = require('../config/db');

const createTask = async (req, res) => {
  const { title, description = '', status = 'pending' } = req.body;

  if (!title) {
    return res.status(400).json({ message: 'Title is required' });
  }

  try {
    const [result] = await pool.execute(
      'INSERT INTO tasks (user_id, title, description, status) VALUES (?, ?, ?, ?)',
      [req.user.id, title, description, status]
    );

    return res.status(201).json({
      id: result.insertId,
      user_id: req.user.id,
      title,
      description,
      status,
    });
  } catch (err) {
    console.error('Error creating task:', err);
    return res.status(500).json({ message: 'Could not create task' });
  }
};

const getTasks = async (req, res) => {
  try {
    const [tasks] = await pool.execute(
      'SELECT id, title, description, status, created_at, updated_at FROM tasks WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );

    return res.json(tasks);
  } catch (err) {
    console.error('Error fetching tasks:', err);
    return res.status(500).json({ message: 'Could not fetch tasks' });
  }
};

const updateTask = async (req, res) => {
  const { id } = req.params;
  const { title, description, status } = req.body;

  console.log('DEBUG updateTask - req.user:', req.user);
  console.log('DEBUG updateTask - id:', id);
  console.log('DEBUG updateTask - body:', { title, description, status });

  // Validate task ID
  if (!id || isNaN(parseInt(id))) {
    return res.status(400).json({ message: 'Invalid task ID' });
  }

  const fields = [];
  const values = [];

  // Only add fields that are explicitly provided and not undefined
  if (title !== undefined && title !== null && title !== '') {
    fields.push('title = ?');
    values.push(title);
  }
  if (description !== undefined && description !== null) {
    fields.push('description = ?');
    values.push(description);
  }
  if (status !== undefined && status !== null && status !== '') {
    fields.push('status = ?');
    values.push(status);
  }

  if (!fields.length) {
    return res.status(400).json({ message: 'No fields to update' });
  }

  // Add WHERE clause parameters
  values.push(parseInt(id), req.user.id);

  try {
    const query = `UPDATE tasks SET ${fields.join(', ')} WHERE id = ? AND user_id = ?`;
    console.log('DEBUG SQL Query:', query);
    console.log('DEBUG SQL Values:', values);

    const [result] = await pool.execute(query, values);

    if (!result.affectedRows) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Return the updated task
    const [updatedTask] = await pool.execute(
      'SELECT id, title, description, status, created_at, updated_at FROM tasks WHERE id = ? AND user_id = ?',
      [parseInt(id), req.user.id]
    );

    return res.json(updatedTask[0] || { message: 'Task updated' });
  } catch (err) {
    console.error('Error updating task:', err);
    return res.status(500).json({ message: 'Could not update task' });
  }
};

const deleteTask = async (req, res) => {
  const { id } = req.params;

  // Validate task ID
  if (!id || isNaN(parseInt(id))) {
    return res.status(400).json({ message: 'Invalid task ID' });
  }

  try {
    const [result] = await pool.execute(
      'DELETE FROM tasks WHERE id = ? AND user_id = ?',
      [parseInt(id), req.user.id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({ message: 'Task not found' });
    }

    return res.json({ message: 'Task deleted' });
  } catch (err) {
    console.error('Error deleting task:', err);
    return res.status(500).json({ message: 'Could not delete task' });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
};
