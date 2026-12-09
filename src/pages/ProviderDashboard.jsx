
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
    FaHome,
    FaBriefcase,
    FaPlus,
    FaCalendarAlt,
    FaCalendarCheck,
    FaUser,
    FaSignOutAlt,
    FaBars,
    FaUsers,
    FaRupeeSign,
    FaClock
} from 'react-icons/fa';

import { useAuth } from '../context/AuthContext';

function ProviderDashboard() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const [menuOpen, setMenuOpen] = useState(false);

    // Logout
    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    // Sidebar menu
    const menuItems = [
        {
            name: 'Dashboard',
            icon: <FaHome />,
            path: '/provider-dashboard'
        },
        {
            name: 'My Services',
            icon: <FaBriefcase />,
            path: '/provider/services'
        },
        {
            name: 'Add Service',
            icon: <FaPlus />,
            path: '/provider/add-service'
        },
        {
            name: 'Availability',
            icon: <FaCalendarAlt />,
            path: '/provider/availability'
        },
        {
            name: 'Bookings',
            icon: <FaCalendarCheck />,
            path: '/provider/bookings'
        },
        {
            name: 'My Profile',
            icon: <FaUser />,
            path: '/provider/profile'
        }
    ];

    // Dashboard statistics
    const stats = [
        {
            title: 'Total Services',
            value: '0',
            icon: <FaBriefcase />
        },
        {
            title: 'Total Bookings',
            value: '0',
            icon: <FaCalendarCheck />
        },
        {
            title: 'Pending Requests',
            value: '0',
            icon: <FaClock />
        },
        {
            title: 'Total Earnings',
            value: '₹0',
            icon: <FaRupeeSign />
        }
    ];

    return (
        <div className="min-h-screen bg-[#fcfaf7] flex">

            {/* Sidebar */}
            <aside className="hidden md:flex w-64 bg-[#302925] text-white min-h-screen flex-col p-6">

                <h1 className="text-3xl font-semibold mb-2">
                    WedMate
                </h1>

                <p className="text-sm text-[#c9b9ad] mb-10">
                    Provider Panel
                </p>

                <nav className="space-y-3">

                    {menuItems.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => navigate(item.path)}
                            className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg text-left transition ${
                                index === 0
                                    ? 'bg-[#a77b69] text-white'
                                    : 'text-[#e7ddd5] hover:bg-[#49403a]'
                            }`}
                        >
                            {item.icon}
                            {item.name}
                        </button>
                    ))}

                </nav>

                <button
                    onClick={handleLogout}
                    className="mt-auto flex items-center gap-3 px-4 py-3 text-[#e7ddd5] hover:text-white"
                >
                    <FaSignOutAlt />
                    Logout
                </button>

            </aside>

            {/* Main Content */}
            <main className="flex-1 p-5 md:p-10">

                {/* Header */}
                <div className="flex justify-between items-center mb-10">

                    <div>
                        <h2 className="text-3xl md:text-4xl text-[#302925]">
                            Provider Dashboard
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Welcome back, {user?.username || 'Provider'}
                        </p>
                    </div>

                    <div className="flex gap-4 items-center">

                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="md:hidden text-2xl text-[#302925]"
                        >
                            <FaBars />
                        </button>

                        <button
                            onClick={handleLogout}
                            className="hidden md:flex items-center gap-2 text-[#a77b69]"
                        >
                            <FaSignOutAlt />
                            Logout
                        </button>

                    </div>

                </div>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div className="md:hidden bg-[#302925] rounded-xl p-4 mb-6 space-y-2">

                        {menuItems.map((item, index) => (
                            <button
                                key={index}
                                onClick={() => {
                                    navigate(item.path);
                                    setMenuOpen(false);
                                }}
                                className="w-full flex items-center gap-3 text-white p-3 rounded-lg hover:bg-[#49403a]"
                            >
                                {item.icon}
                                {item.name}
                            </button>
                        ))}

                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 text-white p-3"
                        >
                            <FaSignOutAlt />
                            Logout
                        </button>

                    </div>
                )}

                {/* Welcome Card */}
                <div className="bg-[#a77b69] text-white rounded-2xl p-7 md:p-10 mb-8">

                    <p className="text-sm text-[#f4e7df]">
                        WEDMATE SERVICE PARTNER
                    </p>

                    <h3 className="text-3xl md:text-4xl mt-3">
                        Grow Your Wedding Business
                    </h3>

                    <p className="mt-3 text-sm text-[#f4e7df]">
                        Manage your services, connect with customers
                        and grow your business with WedMate.
                    </p>

                    <button
                        onClick={() => navigate('/provider/add-service')}
                        className="mt-6 bg-white text-[#a77b69] px-6 py-3 rounded-full font-semibold hover:bg-[#f5ebe6] transition"
                    >
                        + Add New Service
                    </button>

                </div>

                {/* Statistics */}
                <h3 className="text-2xl text-[#302925] mb-5">
                    Business Overview
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl p-6 shadow-sm border border-[#eee7e1]"
                        >

                            <div className="flex justify-between items-center">

                                <p className="text-gray-500 text-sm">
                                    {stat.title}
                                </p>

                                <span className="text-[#a77b69] text-xl">
                                    {stat.icon}
                                </span>

                            </div>

                            <h4 className="text-3xl font-semibold text-[#302925] mt-4">
                                {stat.value}
                            </h4>

                        </div>
                    ))}

                </div>

                {/* Quick Actions */}
                <div className="mt-10">

                    <h3 className="text-2xl text-[#302925] mb-5">
                        Quick Actions
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                        <button
                            onClick={() => navigate('/provider/add-service')}
                            className="text-left bg-white border border-[#eee7e1] rounded-xl p-6 hover:shadow-md transition"
                        >
                            <FaPlus className="text-2xl text-[#a77b69] mb-4" />

                            <h4 className="text-lg font-semibold text-[#302925]">
                                Add New Service
                            </h4>

                            <p className="text-gray-500 text-sm mt-2">
                                List a new wedding service for customers.
                            </p>
                        </button>

                        <button
                            onClick={() => navigate('/provider/bookings')}
                            className="text-left bg-white border border-[#eee7e1] rounded-xl p-6 hover:shadow-md transition"
                        >
                            <FaCalendarCheck className="text-2xl text-[#a77b69] mb-4" />

                            <h4 className="text-lg font-semibold text-[#302925]">
                                Manage Bookings
                            </h4>

                            <p className="text-gray-500 text-sm mt-2">
                                View and respond to customer requests.
                            </p>
                        </button>

                        <button
                            onClick={() => navigate('/provider/availability')}
                            className="text-left bg-white border border-[#eee7e1] rounded-xl p-6 hover:shadow-md transition"
                        >
                            <FaCalendarAlt className="text-2xl text-[#a77b69] mb-4" />

                            <h4 className="text-lg font-semibold text-[#302925]">
                                Manage Availability
                            </h4>

                            <p className="text-gray-500 text-sm mt-2">
                                Update your available dates and slots.
                            </p>
                        </button>

                    </div>

                </div>

                {/* Recent Bookings */}
                <div className="mt-10 bg-white rounded-xl border border-[#eee7e1] p-6">

                    <div className="flex justify-between items-center mb-5">

                        <h3 className="text-xl font-semibold text-[#302925]">
                            Recent Bookings
                        </h3>

                        <button
                            onClick={() => navigate('/provider/bookings')}
                            className="text-[#a77b69] text-sm font-semibold"
                        >
                            View All
                        </button>

                    </div>

                    <div className="text-center py-10">

                        <FaCalendarCheck className="text-4xl text-gray-300 mx-auto mb-4" />

                        <p className="text-gray-500">
                            No bookings available yet.
                        </p>

                        <p className="text-gray-400 text-sm mt-2">
                            Your customer booking requests will appear here.
                        </p>

                    </div>

                </div>

                {/* Footer */}
                <p className="text-center text-gray-400 text-sm mt-12">
                    © 2026 WedMate. Provider Dashboard.
                </p>

            </main>

        </div>
    );
}

export default ProviderDashboard;
