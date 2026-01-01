import { useEffect, useMemo, useState } from 'react';
import api from '../services/api';

const initialTask = { title: '', description: '', status: 'pending' };

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(initialTask);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchTasks = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api.get('/api/tasks');
        setTasks(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  const filtered = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        (task.description || '').toLowerCase().includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === 'all' || task.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [tasks, search, statusFilter]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Title is required');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const res = await api.post('/api/tasks', form);
      setTasks((prev) => [...prev, res.data]);
      setForm(initialTask);
    } catch (err) {
      setError(`Failed to create task: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (id, updates) => {
    try {
      setError('');
      const taskId = Number(id);
      const res = await api.put(`/api/tasks/${taskId}`, updates);
      const updated = res.data || updates;
      setTasks((prev) => prev.map((t) => (Number(t.id) === taskId ? { ...t, ...updated } : t)));
    } catch (err) {
      setError(`Failed to update task: ${err.message}`);
    }
  };

  const handleDelete = async (id) => {
    try {
      setError('');
      await api.delete(`/api/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(`Failed to delete task: ${err.message}`);
    }
  };

  if (loading) {
    return <p className="text-gray-600">Loading tasks...</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <input
          type="text"
          placeholder="Search tasks"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-2/3 rounded-md border px-3 py-2"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="w-full sm:w-1/3 rounded-md border px-3 py-2"
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          className="border px-3 py-2 rounded"
        />
        <input
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          className="border px-3 py-2 rounded"
        />
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="border px-3 py-2 rounded"
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <button
          type="submit"
          disabled={saving}
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          {saving ? 'Saving...' : 'Add Task'}
        </button>
      </form>

      {error && <p className="text-red-600">{error}</p>}

      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((task) => (
          <div key={task.id} className="border p-4 rounded">
            <h3 className="font-semibold">{task.title}</h3>
            <p className="text-sm">{task.description}</p>
            <div className="flex gap-2 mt-2">
              <button
                onClick={() =>
                  handleUpdate(task.id, {
                    status:
                      task.status === 'completed'
                        ? 'pending'
                        : 'completed',
                  })
                }
                className="border px-3 py-1 rounded"
              >
                Toggle
              </button>
              <button
                onClick={() => handleDelete(task.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tasks;
