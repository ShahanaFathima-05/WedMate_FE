
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import {
    FaUsers,
    FaUserTie,
    FaConciergeBell,
    FaCalendarCheck,
    FaSignOutAlt,
    FaChartPie,
    FaEnvelope
} from 'react-icons/fa';

import API from '../services/api';
import { useAuth } from '../context/AuthContext';

function AdminDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [stats, setStats] = useState({
        totalUsers: 0,
        totalProviders: 0,
        totalServices: 0,
        totalBookings: 0,
        pendingProviders: 0,
        bookingStats: {
            pending: 0,
            confirmed: 0,
            rejected: 0,
            cancelled: 0,
            completed: 0
        }
    });

    const [loading, setLoading] = useState(true);

    const fetchStats = async () => {
        try {
            const response = await API.get('/dashboard/stats');
            setStats(response.data.stats);
        } catch (error) {
            console.error('Dashboard statistics error:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/admin-login');
    };

    const cards = [
        {
            title: 'Total Customers',
            value: stats.totalUsers,
            icon: <FaUsers />,
            link: '/admin/users'
        },
        {
            title: 'Total Providers',
            value: stats.totalProviders,
            icon: <FaUserTie />,
            link: '/admin/providers'
        },
        {
            title: 'Total Services',
            value: stats.totalServices,
            icon: <FaConciergeBell />,
            link: '/admin/services'
        },
        {
            title: 'Total Bookings',
            value: stats.totalBookings,
            icon: <FaCalendarCheck />,
            link: '/admin/bookings'
        },
        {
            title: 'Pending Approvals',
            value: stats.pendingProviders,
            icon: <FaUserTie />,
            link: '/admin/providers'
        },
        {
            title: 'Contact Messages',
            value: 'View Messages',
            icon: <FaEnvelope />,
            link: '/admin/contact-messages'
        }
    ];

    const bookingStatuses = [
        { name: 'Pending', value: stats.bookingStats.pending, color: 'bg-yellow-500' },
        { name: 'Confirmed', value: stats.bookingStats.confirmed, color: 'bg-green-500' },
        { name: 'Rejected', value: stats.bookingStats.rejected, color: 'bg-red-500' },
        { name: 'Cancelled', value: stats.bookingStats.cancelled, color: 'bg-gray-500' },
        { name: 'Completed', value: stats.bookingStats.completed, color: 'bg-blue-500' }
    ];

    return (
        <div className="min-h-screen bg-[#fcfaf7]">

            {/* Sidebar */}
            <aside className="fixed left-0 top-0 h-screen w-64 bg-[#302925] text-white p-6 hidden md:flex flex-col">

                <h1 className="text-2xl font-bold text-[#e7c6b5] mb-10">
                    WedMate
                </h1>

                <nav className="flex flex-col gap-3 flex-1">

                    <Link
                        to="/admin-dashboard"
                        className="bg-[#a77b69] rounded-lg p-3"
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/admin/providers"
                        className="hover:bg-white/10 rounded-lg p-3"
                    >
                        Providers
                    </Link>

                    <Link
                        to="/admin/users"
                        className="hover:bg-white/10 rounded-lg p-3"
                    >
                        Customers
                    </Link>

                    <Link
                        to="/admin/categories"
                        className="hover:bg-white/10 rounded-lg p-3"
                    >
                        Categories
                    </Link>

                    <Link
                        to="/admin/services"
                        className="hover:bg-white/10 rounded-lg p-3"
                    >
                        Services
                    </Link>

                    <Link
                        to="/admin/bookings"
                        className="hover:bg-white/10 rounded-lg p-3"
                    >
                        Bookings
                    </Link>

                    <Link
                        to="/admin/contact-messages"
                        className="hover:bg-white/10 rounded-lg p-3 flex items-center gap-3"
                    >
                        <FaEnvelope />
                        Contact Messages
                    </Link>

                </nav>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-500/20 text-red-300"
                >
                    <FaSignOutAlt />
                    Logout
                </button>

            </aside>

            {/* Main Content */}
            <main className="md:ml-64 p-6 md:p-10">

                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-10">

                    <div>
                        <p className="text-sm text-[#a77b69] font-semibold uppercase tracking-widest">
                            WedMate Administration
                        </p>

                        <h2 className="text-3xl font-bold text-[#302925] mt-2">
                            Admin Dashboard
                        </h2>

                        <p className="text-gray-500 mt-1">
                            Welcome back, {user?.username || 'Admin'}!
                        </p>
                    </div>

                    <button
                        onClick={fetchStats}
                        className="bg-[#302925] text-white px-5 py-3 rounded-xl hover:bg-[#a77b69]"
                    >
                        Refresh Statistics
                    </button>

                </div>

                {/* Statistics Cards */}
                {loading ? (
                    <p className="text-gray-500 py-10">
                        Loading dashboard statistics...
                    </p>
                ) : (
                    <>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">

                            {cards.map((card, index) => (
                                <Link
                                    to={card.link}
                                    key={index}
                                    className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition"
                                >

                                    <div className="flex justify-between items-center">
                                        <p className="text-gray-500">
                                            {card.title}
                                        </p>

                                        <span className="text-2xl text-[#a77b69]">
                                            {card.icon}
                                        </span>
                                    </div>

                                    <h3 className="text-3xl font-bold text-[#302925] mt-4">
                                        {card.value}
                                    </h3>

                                </Link>
                            ))}

                        </div>

                        {/* Booking Status */}
                        <div className="bg-white rounded-2xl shadow-sm p-6">

                            <div className="flex items-center gap-3 mb-6">
                                <FaChartPie className="text-[#a77b69] text-xl" />

                                <h3 className="text-xl font-bold text-[#302925]">
                                    Booking Status Overview
                                </h3>
                            </div>

                            <div className="space-y-5">

                                {bookingStatuses.map((item) => {
                                    const percentage = stats.totalBookings
                                        ? (item.value / stats.totalBookings) * 100
                                        : 0;

                                    return (
                                        <div key={item.name}>

                                            <div className="flex justify-between text-sm mb-2">
                                                <span className="text-gray-600">
                                                    {item.name}
                                                </span>

                                                <span className="font-semibold text-[#302925]">
                                                    {item.value}
                                                </span>
                                            </div>

                                            <div className="w-full bg-gray-100 rounded-full h-3">
                                                <div
                                                    className={`${item.color} h-3 rounded-full transition-all`}
                                                    style={{ width: `${percentage}%` }}
                                                />
                                            </div>

                                        </div>
                                    );
                                })}

                            </div>
                        </div>

                    </>
                )}

            </main>
        </div>
    );
}

export default AdminDashboard;
