
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaShieldAlt, FaEnvelope, FaLock } from 'react-icons/fa';

import API from '../services/api';
import { useAuth } from '../context/AuthContext';

function AdminLogin() {

    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError('');

        try {
            const response = await API.post('/users/login', {
                email,
                password
            });

            const { token, user } = response.data;

            // Only admin accounts can enter this page
            if (user?.role !== 'admin') {
                setError('Access denied. This login is only for administrators.');
                return;
            }

            login(user, token);
            navigate('/admin-dashboard');

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Invalid email or password.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#fcfaf7] flex items-center justify-center px-4 py-10">

            <div className="bg-white w-full max-w-md p-8 md:p-10 rounded-2xl shadow-sm border border-[#eee5df]">

                <div className="text-center mb-8">

                    <div className="w-16 h-16 rounded-full bg-[#f5eae5] flex items-center justify-center mx-auto mb-5">
                        <FaShieldAlt className="text-2xl text-[#a77b69]" />
                    </div>

                    <p className="text-xs uppercase tracking-[3px] text-[#a77b69] mb-3">
                        WedMate Administration
                    </p>

                    <h1 className="text-3xl font-serif text-[#302925]">
                        Admin Login
                    </h1>

                    <p className="text-gray-500 text-sm mt-3">
                        Sign in to manage the WedMate platform.
                    </p>

                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block text-sm text-gray-600 mb-2">
                            Email Address
                        </label>

                        <div className="relative">
                            <FaEnvelope className="absolute left-4 top-4 text-gray-400" />

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Admin email"
                                required
                                className="w-full border border-gray-200 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[#a77b69]"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600 mb-2">
                            Password
                        </label>

                        <div className="relative">
                            <FaLock className="absolute left-4 top-4 text-gray-400" />

                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter password"
                                required
                                className="w-full border border-gray-200 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[#a77b69]"
                            />
                        </div>
                    </div>

                    {error && (
                        <p className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#a77b69] text-white py-3 rounded-lg hover:bg-[#906756] transition disabled:opacity-50"
                    >
                        {loading ? 'Signing in...' : 'Login as Admin'}
                    </button>

                </form>

                <div className="text-center mt-7">
                    <Link
                        to="/"
                        className="text-sm text-[#a77b69] hover:underline"
                    >
                        ← Back to Welcome
                    </Link>
                </div>

            </div>

        </div>
    );
}

export default AdminLogin;
