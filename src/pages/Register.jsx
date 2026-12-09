
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaPhone, FaLock, FaHeart } from 'react-icons/fa';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import API from '../services/api';

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        phone: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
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
        setSuccess('');

        try {
            setLoading(true);

            const response = await API.post(
                '/users/register',
                formData
            );

            setSuccess(
                response.data.message || 'Account created successfully!'
            );

            setFormData({
                username: '',
                email: '',
                phone: '',
                password: ''
            });

            setTimeout(() => {
                navigate('/login');
            }, 1500);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Registration failed. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#fcfaf7]">

            <Navbar />

            <section className="max-w-7xl mx-auto px-6 py-16">

                <div className="max-w-5xl mx-auto grid md:grid-cols-2 bg-white shadow-xl">

                    {/* Left Section */}
                    <div className="bg-[#f1e8e1] p-10 md:p-14 flex flex-col justify-center">

                        <FaHeart className="text-[#a77b69] text-3xl mb-8" />

                        <p className="text-[#a77b69] tracking-[4px] text-xs font-semibold">
                            JOIN WEDMATE
                        </p>

                        <h1 className="font-serif text-4xl md:text-5xl leading-tight mt-5">
                            Let's make your special day unforgettable.
                        </h1>

                        <p className="text-[#766b63] leading-8 mt-6">
                            Create your account and discover talented
                            wedding professionals, explore services
                            and manage your bookings with ease.
                        </p>

                        <img
                            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80"
                            alt="Beautiful wedding celebration"
                            className="w-full h-48 object-cover mt-10"
                        />

                    </div>

                    {/* Registration Form */}
                    <div className="p-8 md:p-14">

                        <p className="text-[#a77b69] tracking-[4px] text-xs font-semibold">
                            CREATE ACCOUNT
                        </p>

                        <h2 className="font-serif text-4xl mt-4">
                            Join WedMate
                        </h2>

                        <p className="text-[#89817a] text-sm mt-3 mb-8">
                            Enter your details to get started.
                        </p>

                        <form onSubmit={handleSubmit}>

                            {/* Username */}
                            <div className="mb-5">
                                <label className="block text-sm mb-2 text-[#514941]">
                                    Full Name
                                </label>

                                <div className="flex items-center border border-[#e5ddd5] px-4 py-3 focus-within:border-[#a77b69]">
                                    <FaUser className="text-[#a77b69] mr-3" />

                                    <input
                                        type="text"
                                        name="username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        className="w-full outline-none bg-transparent text-sm"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="mb-5">
                                <label className="block text-sm mb-2 text-[#514941]">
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
                                        className="w-full outline-none bg-transparent text-sm"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="mb-5">
                                <label className="block text-sm mb-2 text-[#514941]">
                                    Phone Number
                                </label>

                                <div className="flex items-center border border-[#e5ddd5] px-4 py-3 focus-within:border-[#a77b69]">
                                    <FaPhone className="text-[#a77b69] mr-3" />

                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Enter your phone number"
                                        className="w-full outline-none bg-transparent text-sm"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div className="mb-6">
                                <label className="block text-sm mb-2 text-[#514941]">
                                    Password
                                </label>

                                <div className="flex items-center border border-[#e5ddd5] px-4 py-3 focus-within:border-[#a77b69]">
                                    <FaLock className="text-[#a77b69] mr-3" />

                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Create a password"
                                        className="w-full outline-none bg-transparent text-sm"
                                        minLength={6}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Messages */}
                            {error && (
                                <p className="text-red-600 text-sm mb-4">
                                    {error}
                                </p>
                            )}

                            {success && (
                                <p className="text-green-700 text-sm mb-4">
                                    {success}
                                </p>
                            )}

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[#a77b69] text-white py-4 text-sm tracking-widest hover:bg-[#896252] transition disabled:opacity-60"
                            >
                                {loading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
                            </button>

                        </form>

                        <p className="text-center text-sm text-[#77706b] mt-8">
                            Already have an account?

                            <Link
                                to="/login"
                                className="text-[#a77b69] font-semibold ml-2 hover:underline"
                            >
                                Sign In
                            </Link>
                        </p>

                    </div>

                </div>

            </section>

            <Footer />

        </div>
    );
}

export default Register;
