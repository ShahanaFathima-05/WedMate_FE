
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    FaHeart,
    FaUser,
    FaEnvelope,
    FaPhone,
    FaLock,
    FaBriefcase,
    FaMapMarkerAlt,
    FaCamera
} from 'react-icons/fa';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import API from '../services/api';

function ProviderRegister() {

    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);
    const [categoriesLoading, setCategoriesLoading] = useState(true);

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        phone: '',
        password: '',
        businessName: '',
        businessAddress: '',
        serviceCategory: ''
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    // Fetch service categories
    useEffect(() => {

        const fetchCategories = async () => {
            try {
                const response = await API.get('/categories/active');

                setCategories(response.data.categories || []);

            } catch (err) {
                console.error('Category loading error:', err);

                setError('Unable to load service categories. Please refresh the page.');
            } finally {
                setCategoriesLoading(false);
            }
        };

        fetchCategories();

    }, []);

    // Handle input changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));

    };

    // Submit provider registration
    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);
        setMessage('');
        setError('');

        try {

            const response = await API.post(
                '/users/provider-register',
                formData
            );

            setMessage(
                response.data.message ||
                'Registration successful! Your account is waiting for admin approval.'
            );

            setFormData({
                username: '',
                email: '',
                phone: '',
                password: '',
                businessName: '',
                businessAddress: '',
                serviceCategory: ''
            });

            setTimeout(() => {
                navigate('/login');
            }, 2500);

        } catch (err) {

            setError(
                err.response?.data?.message ||
                'Registration failed. Please try again.'
            );

        } finally {
            setLoading(false);
        }

    };

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-[#fcfaf7] px-4 py-12">

                <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-[#eee5df] p-6 md:p-10">

                    {/* Heading */}
                    <div className="text-center mb-10">

                        <FaHeart className="text-[#a77b69] text-3xl mx-auto mb-4" />

                        <p className="text-xs uppercase tracking-[4px] text-[#a77b69] mb-3">
                            Join Our Wedding Community
                        </p>

                        <h1 className="text-3xl md:text-4xl font-serif text-[#302925]">
                            Become a Wedding Partner
                        </h1>

                        <p className="text-gray-500 mt-3 text-sm">
                            Register your business and connect with customers.
                        </p>

                    </div>

                    <form onSubmit={handleSubmit} className="space-y-7">

                        {/* Personal Information */}
                        <div>

                            <h2 className="text-xl font-serif text-[#302925] mb-5">
                                Personal Information
                            </h2>

                            <div className="grid md:grid-cols-2 gap-5">

                                {/* Name */}
                                <div>
                                    <label className="block text-sm text-gray-600 mb-2">
                                        Full Name
                                    </label>

                                    <div className="relative">
                                        <FaUser className="absolute left-4 top-4 text-gray-400" />

                                        <input
                                            type="text"
                                            name="username"
                                            placeholder="Enter your name"
                                            value={formData.username}
                                            onChange={handleChange}
                                            required
                                            className="w-full border border-gray-200 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[#a77b69]"
                                        />
                                    </div>
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-sm text-gray-600 mb-2">
                                        Email Address
                                    </label>

                                    <div className="relative">
                                        <FaEnvelope className="absolute left-4 top-4 text-gray-400" />

                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Enter your email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full border border-gray-200 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[#a77b69]"
                                        />
                                    </div>
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="block text-sm text-gray-600 mb-2">
                                        Phone Number
                                    </label>

                                    <div className="relative">
                                        <FaPhone className="absolute left-4 top-4 text-gray-400" />

                                        <input
                                            type="tel"
                                            name="phone"
                                            placeholder="Enter phone number"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            className="w-full border border-gray-200 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[#a77b69]"
                                        />
                                    </div>
                                </div>

                                {/* Password */}
                                <div>
                                    <label className="block text-sm text-gray-600 mb-2">
                                        Password
                                    </label>

                                    <div className="relative">
                                        <FaLock className="absolute left-4 top-4 text-gray-400" />

                                        <input
                                            type="password"
                                            name="password"
                                            placeholder="Create password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            required
                                            minLength={6}
                                            className="w-full border border-gray-200 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[#a77b69]"
                                        />
                                    </div>
                                </div>

                            </div>

                        </div>

                        <div className="border-t border-gray-100"></div>

                        {/* Business Information */}
                        <div>

                            <h2 className="text-xl font-serif text-[#302925] mb-5">
                                Business Information
                            </h2>

                            <div className="space-y-5">

                                {/* Business Name */}
                                <div>
                                    <label className="block text-sm text-gray-600 mb-2">
                                        Business Name
                                    </label>

                                    <div className="relative">
                                        <FaBriefcase className="absolute left-4 top-4 text-gray-400" />

                                        <input
                                            type="text"
                                            name="businessName"
                                            placeholder="Enter your business name"
                                            value={formData.businessName}
                                            onChange={handleChange}
                                            required
                                            className="w-full border border-gray-200 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[#a77b69]"
                                        />
                                    </div>
                                </div>

                                {/* Business Address */}
                                <div>
                                    <label className="block text-sm text-gray-600 mb-2">
                                        Business Address
                                    </label>

                                    <div className="relative">
                                        <FaMapMarkerAlt className="absolute left-4 top-4 text-gray-400" />

                                        <textarea
                                            name="businessAddress"
                                            placeholder="Enter your business address"
                                            value={formData.businessAddress}
                                            onChange={handleChange}
                                            required
                                            rows="3"
                                            className="w-full border border-gray-200 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[#a77b69] resize-none"
                                        />
                                    </div>
                                </div>

                                {/* Category */}
                                <div>
                                    <label className="block text-sm text-gray-600 mb-2">
                                        Service Category
                                    </label>

                                    <div className="relative">
                                        <FaCamera className="absolute left-4 top-4 text-gray-400 z-10" />

                                        <select
                                            name="serviceCategory"
                                            value={formData.serviceCategory}
                                            onChange={handleChange}
                                            required
                                            disabled={categoriesLoading || categories.length === 0}
                                            className="w-full appearance-none border border-gray-200 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-[#a77b69] bg-white disabled:bg-gray-100"
                                        >
                                            <option value="">
                                                {categoriesLoading
                                                    ? 'Loading categories...'
                                                    : categories.length === 0
                                                        ? 'No categories available'
                                                        : 'Select your service category'}
                                            </option>

                                            {categories.map((category) => (
                                                <option
                                                    key={category._id}
                                                    value={category._id}
                                                >
                                                    {category.categoryName}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                            </div>

                        </div>

                        {/* Error */}
                        {error && (
                            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
                                {error}
                            </div>
                        )}

                        {/* Success */}
                        {message && (
                            <div className="bg-green-50 text-green-700 p-3 rounded-lg text-sm">
                                {message}
                            </div>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading || categoriesLoading || categories.length === 0}
                            className="w-full bg-[#a77b69] text-white py-3.5 rounded-lg font-medium hover:bg-[#906756] transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading
                                ? 'Registering...'
                                : 'Register as Provider'}
                        </button>

                    </form>

                    {/* Login Link */}
                    <div className="text-center mt-7">

                        <p className="text-gray-500 text-sm">
                            Already registered?{' '}
                            <Link
                                to="/login"
                                className="text-[#a77b69] font-semibold hover:underline"
                            >
                                Login
                            </Link>
                        </p>

                        <p className="text-gray-400 text-xs mt-5">
                            Your provider account requires admin approval.
                        </p>

                    </div>

                </div>

            </div>

            <Footer />
        </>
    );
}

export default ProviderRegister;
