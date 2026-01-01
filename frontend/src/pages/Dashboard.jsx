import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Tasks from '../components/Tasks';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Dashboard = () => {
  const { user, logout, token } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(user);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(!user);
  const [error, setError] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (user) {
        setProfile(user);
        setLoading(false);
      }
      setLoading(true);
      try {
        if (!user) {
          const res = await api.get('/api/auth/me');
          setProfile(res.data);
        }
        const tasksRes = await api.get('/api/tasks');
        setTasks(tasksRes.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const taskStats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === 'completed').length,
    pending: tasks.filter((t) => t.status === 'pending').length,
  };

  const recentTasks = tasks.slice(-3).reverse();

  if (!token) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-gradient-to-b from-gray-900 to-gray-800 text-white transition-all duration-300 fixed h-screen left-0 top-0 shadow-2xl z-50 overflow-y-auto`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            {sidebarOpen && (
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-indigo-400 to-purple-600 flex items-center justify-center font-bold text-lg">
                  ✓
                </div>
                <h1 className="text-xl font-black bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  TaskTracker
                </h1>
              </div>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
            >
              {sidebarOpen ? '✕' : '☰'}
            </button>
          </div>

          <nav className="space-y-2">
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600">
              <span className="text-xl">📊</span>
              {sidebarOpen && <span>Dashboard</span>}
            </div>
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer">
              <span className="text-xl">✓</span>
              {sidebarOpen && <span>Tasks</span>}
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-600 transition-colors text-left"
            >
              <span className="text-xl">🚪</span>
              {sidebarOpen && <span>Logout</span>}
            </button>
          </nav>
        </div>

        <div className="absolute bottom-6 left-6 right-6 border-t border-gray-700 pt-4">
          {sidebarOpen && (
            <div className="text-sm">
              <p className="text-gray-400">Logged in as</p>
              <p className="font-semibold text-indigo-300 truncate">{profile?.name || 'User'}</p>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className={`flex-1 ${sidebarOpen ? 'ml-64' : 'ml-20'} transition-all duration-300`}>
        {/* Header */}
        <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-40">
          <div className="px-8 py-4 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
              <p className="text-sm text-gray-500">Welcome back, {profile?.name || 'User'}! 👋</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">{profile?.name}</p>
                <p className="text-xs text-gray-500">{profile?.email}</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-600 flex items-center justify-center font-bold text-white">
                {profile?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="p-8">
          {loading && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">Loading dashboard...</p>
            </div>
          )}
          {error && (
            <div className="mb-6 rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-700">
              ⚠ {error}
            </div>
          )}

          {!loading && (
            <>
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Total Tasks Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Total Tasks</p>
                      <p className="text-4xl font-bold text-gray-900 mt-2">{taskStats.total}</p>
                    </div>
                    <div className="h-12 w-12 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-xl">
                      📋
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-4">All your tasks</p>
                </div>

                {/* Completed Tasks Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Completed</p>
                      <p className="text-4xl font-bold text-green-600 mt-2">{taskStats.completed}</p>
                    </div>
                    <div className="h-12 w-12 rounded-lg bg-green-100 text-green-600 flex items-center justify-center text-xl">
                      ✅
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-4">
                    {taskStats.total > 0 ? Math.round((taskStats.completed / taskStats.total) * 100) : 0}% complete
                  </p>
                </div>

                {/* Pending Tasks Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Pending</p>
                      <p className="text-4xl font-bold text-orange-600 mt-2">{taskStats.pending}</p>
                    </div>
                    <div className="h-12 w-12 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center text-xl">
                      ⏳
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-4">Need attention</p>
                </div>
              </div>

              {/* Task Overview & Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                {/* Task Overview */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">📈 Task Overview</h3>
                  <div className="h-48 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg flex items-center justify-center">
                    <p className="text-gray-500 text-center">
                      Task summary chart coming soon
                    </p>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">🕐 Recent Activity</h3>
                  {recentTasks.length > 0 ? (
                    <div className="space-y-3">
                      {recentTasks.map((task, idx) => (
                        <div key={task._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100 hover:bg-gray-100 transition-colors">
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">{task.title}</p>
                            <p className="text-xs text-gray-500 mt-1">Created just now</p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              task.status === 'completed'
                                ? 'bg-green-100 text-green-700'
                                : task.status === 'in-progress'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-yellow-100 text-yellow-700'
                            }`}
                          >
                            {task.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-8">No recent tasks</p>
                  )}
                </div>
              </div>

              {/* Task Management Section */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-6">✓ Task Management</h3>
                <Tasks />
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
