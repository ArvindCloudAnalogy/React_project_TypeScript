import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const { user, logout } = useContext(UserContext)!; 
    const navigate = useNavigate();
    const displayName = user?.username || user?.email?.split("@")[0] || "User";

    const handleLogout = () => {
        logout();          
        navigate("/signin"); 
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <header className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-800">
                        Dashboard
                    </h1>

                    <div className="flex items-center gap-4">
                        <span className="text-black font-semibold m-2">
                            Welcome, <strong className="text-xl">{displayName}</strong>
                        </span>

                        <button
                            onClick={handleLogout}
                            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto p-6">
                <h2 className="text-3xl font-semibold text-gray-800 mb-6">
                    Overview 📊
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                        <h3 className="text-gray-500 text-sm">Users</h3>
                        <p className="text-3xl font-bold mt-2">5</p>
                    </div>
                </div>

                <div className="mt-8 bg-white rounded-2xl shadow p-6">
                    <h3 className="text-xl font-semibold mb-4 ">
                        Recent Activity
                    </h3>

                    <ul className="space-y-3">
                        <li className="p-3 bg-gray-50 rounded-lg  shadow hover:shadow-lg transition">
                            New user registered
                        </li>

                        <li className="p-3 bg-gray-50 rounded-lg  shadow hover:shadow-lg transition">
                            Profile updated
                        </li>
                    </ul>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
