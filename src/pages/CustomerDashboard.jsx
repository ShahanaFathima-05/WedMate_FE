
import { useNavigate } from 'react-router-dom';
import {
    FaHeart,
    FaCalendarCheck,
    FaSearch,
    FaUser,
    FaSignOutAlt,
    FaArrowRight,
    FaClipboardList
} from 'react-icons/fa';

import { useAuth } from '../context/AuthContext';

function CustomerDashboard() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const dashboardItems = [
        {
            title: 'Explore Services',
            description: 'Find the perfect wedding vendors for your special day.',
            icon: <FaSearch />,
            path: '/services',
            button: 'Browse Services'
        },
        {
            title: 'My Bookings',
            description: 'View and manage your wedding service bookings.',
            icon: <FaCalendarCheck />,
            path: '/customer/bookings',
            button: 'View Bookings'
        },
        {
            title: 'My Profile',
            description: 'Manage your personal information and account.',
            icon: <FaUser />,
            path: '/customer/profile',
            button: 'View Profile'
        }
    ];

    return (
        <div className="min-h-screen bg-[#fcfaf7]">

            {/* Navbar */}
            <nav className="flex items-center justify-between border-b border-[#eee5dc] bg-white px-6 py-5 md:px-12">

                <h1
                    onClick={() => navigate('/home')}
                    className="cursor-pointer text-2xl font-bold text-[#a77b69]"
                >
                    WedMate
                </h1>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 rounded-full border border-[#a77b69] px-5 py-2 text-sm font-semibold text-[#a77b69] transition hover:bg-[#a77b69] hover:text-white"
                >
                    <FaSignOutAlt />
                    Logout
                </button>

            </nav>

            <main className="mx-auto max-w-7xl px-5 py-10 md:px-10">

                {/* Welcome Section */}
                <section className="mb-10 rounded-3xl bg-[#eee2d9] px-6 py-10 md:px-12">

                    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#98715f]">
                        Customer Dashboard
                    </p>

                    <h2 className="text-3xl font-bold text-[#302925] md:text-5xl">
                        Welcome, {user?.username || 'Guest'}!
                    </h2>

                    <p className="mt-4 max-w-xl leading-7 text-[#68564c]">
                        Your dream wedding starts here. Discover trusted
                        wedding professionals and manage all your bookings
                        in one place.
                    </p>

                    <button
                        onClick={() => navigate('/services')}
                        className="mt-7 flex items-center gap-3 rounded-full bg-[#a77b69] px-7 py-3 font-semibold text-white transition hover:bg-[#8f6859]"
                    >
                        Explore Services
                        <FaArrowRight />
                    </button>

                </section>

                {/* Quick Overview */}
                <section className="mb-10">

                    <h2 className="mb-5 text-2xl font-bold text-[#302925]">
                        Your Wedding Planner
                    </h2>

                    <div className="grid gap-5 md:grid-cols-3">

                        <div className="rounded-2xl border border-[#eee5dc] bg-white p-6 shadow-sm">
                            <FaHeart className="mb-4 text-3xl text-[#a77b69]" />

                            <h3 className="text-lg font-semibold text-[#302925]">
                                Your Dream Wedding
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Discover everything you need to make your
                                wedding celebration special.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-[#eee5dc] bg-white p-6 shadow-sm">
                            <FaClipboardList className="mb-4 text-3xl text-[#a77b69]" />

                            <h3 className="text-lg font-semibold text-[#302925]">
                                Easy Booking
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Book your preferred wedding services
                                with just a few steps.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-[#eee5dc] bg-white p-6 shadow-sm">
                            <FaCalendarCheck className="mb-4 text-3xl text-[#a77b69]" />

                            <h3 className="text-lg font-semibold text-[#302925]">
                                Stay Organized
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Keep track of your bookings and
                                important wedding arrangements.
                            </p>
                        </div>

                    </div>

                </section>

                {/* Dashboard Navigation */}
                <section>

                    <h2 className="mb-5 text-2xl font-bold text-[#302925]">
                        Manage Your Account
                    </h2>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

                        {dashboardItems.map((item, index) => (

                            <div
                                key={index}
                                className="rounded-2xl border border-[#eee5dc] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                            >

                                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#f3e9e2] text-2xl text-[#a77b69]">
                                    {item.icon}
                                </div>

                                <h3 className="text-xl font-bold text-[#302925]">
                                    {item.title}
                                </h3>

                                <p className="mt-3 min-h-12 text-sm leading-6 text-gray-500">
                                    {item.description}
                                </p>

                                <button
                                    onClick={() => navigate(item.path)}
                                    className="mt-5 flex items-center gap-2 font-semibold text-[#a77b69] hover:text-[#805c4e]"
                                >
                                    {item.button}
                                    <FaArrowRight />
                                </button>

                            </div>

                        ))}

                    </div>

                </section>

            </main>

            {/* Footer */}
            <footer className="mt-12 bg-[#302925] px-6 py-6 text-center text-sm text-white/70">
                © {new Date().getFullYear()} WedMate. All rights reserved.
            </footer>

        </div>
    );
}

export default CustomerDashboard;
