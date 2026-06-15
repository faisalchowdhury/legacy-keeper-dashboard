import { useNavigate } from "react-router";

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-3 flex justify-between items-center">
      <h1 className="text-xl font-semibold text-gray-800">
        Welcome back, User
      </h1>
      <button
        onClick={handleLogout}
        className="px-3 py-1 text-sm bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition"
      >
        Logout
      </button>
    </header>
  );
};

export default Header;
