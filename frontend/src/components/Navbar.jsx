import { useAuth } from '../context/AuthContext';

const Navbar = ({ onLogout }) => {
  const { user } = useAuth();

  return (
    <header className="w-full bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">T</div>
          <div>
            <p className="text-lg font-semibold text-gray-800">TaskTracker</p>
            <p className="text-xs text-gray-500">Stay on top of your work</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <p className="text-sm text-gray-700">{user?.name}</p>
          <button
            onClick={onLogout}
            className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
