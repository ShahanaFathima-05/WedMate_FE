
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHeart, FaEnvelope, FaLock } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

function Login() {

    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            setLoading(true);

            const response = await API.post('/users/login', formData);

            const { token, user } = response.data;

            login(user, token);

            // Redirect according to role
            if (user.role === 'admin') {
                navigate('/admin-dashboard');
            } else if (user.role === 'provider') {
                navigate('/provider-dashboard');
            } else {
                navigate('/customer-dashboard');
            }

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Login failed. Please check your details.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#fcfaf7]">

            <Navbar />

            <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">

                <div className="max-w-5xl mx-auto grid md:grid-cols-2 bg-white shadow-xl">

                    {/* Left Side */}
                    <div className="bg-[#f1e8e1] p-10 md:p-14 flex flex-col justify-center">

                        <FaHeart className="text-[#a77b69] text-3xl mb-8" />

                        <p className="text-[#a77b69] tracking-[4px] text-xs font-semibold">
                            WELCOME BACK
                        </p>

                        <h1 className="font-serif text-4xl md:text-5xl leading-tight mt-5">
                            Your beautiful journey continues here.
                        </h1>

                        <p className="text-[#766b63] leading-8 mt-6">
                            Sign in to discover wedding services,
                            manage your bookings and make your
                            special celebration unforgettable.
                        </p>

                        <div className="mt-10">
                            <img
                                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80"
                                alt="Wedding celebration"
                                className="w-full h-48 object-cover"
                            />
                        </div>

                    </div>

                    {/* Login Form */}
                    <div className="p-8 md:p-14 flex flex-col justify-center">

                        <p className="text-[#a77b69] text-xs tracking-[4px] font-semibold">
                            SIGN IN
                        </p>

                        <h2 className="font-serif text-4xl mt-4">
                            Welcome Back
                        </h2>

                        <p className="text-[#89817a] text-sm mt-3 mb-9">
                            Enter your account details to continue.
                        </p>

                        <form onSubmit={handleSubmit}>

                            {/* Email */}
                            <div className="mb-6">
                                <label className="block text-sm text-[#514941] mb-2">
                                    Email Address
                                </label>

                                <div className="flex items-center border border-[#e5ddd5] px-4 py-3 focus-within:border-[#a77b69]">
                                    <FaEnvelope className="text-[#a77b69] mr-3" />

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        className="w-full outline-none text-sm bg-transparent"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div className="mb-6">
                                <label className="block text-sm text-[#514941] mb-2">
                                    Password
                                </label>

                                <div className="flex items-center border border-[#e5ddd5] px-4 py-3 focus-within:border-[#a77b69]">
                                    <FaLock className="text-[#a77b69] mr-3" />

                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Enter your password"
                                        className="w-full outline-none text-sm bg-transparent"
                                        required
                                    />
                                </div>
                                <div className="text-right mt-2">
                                    <Link
                                        to="/forgot-password"
                                        className="text-sm text-[#a77b69] hover:underline"
                                    >
                                        Forgot Password?
                                    </Link>
                                </div>
                            </div>

                            {/* Error */}
                            {error && (
                                <p className="text-red-600 text-sm mb-5">
                                    {error}
                                </p>
                            )}

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[#a77b69] text-white py-4 text-sm tracking-widest hover:bg-[#896252] transition disabled:opacity-60"
                            >
                                {loading ? 'SIGNING IN...' : 'SIGN IN'}
                            </button>

                        </form>

                        <p className="text-center text-sm text-[#77706b] mt-8">
                            Don't have an account?

                            <Link
                                to="/register"
                                className="text-[#a77b69] font-semibold ml-2 hover:underline"
                            >
                                Create Account
                            </Link>
                        </p>

                    </div>

                </div>

            </section>

            <Footer />

        </div>
    );
}

export default Login;
