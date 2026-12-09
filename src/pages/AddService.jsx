
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaPlus, FaImage } from 'react-icons/fa';

import API from '../services/api';

function AddService() {
    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);

    const [formData, setFormData] = useState({
        categoryId: '',
        serviceName: '',
        description: '',
        price: '',
        location: '',
        serviceImage: ''
    });

    const [loading, setLoading] = useState(false);
    const [categoryLoading, setCategoryLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Fetch active categories
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await API.get('/categories/active');

                setCategories(response.data.categories || []);
            } catch (error) {
                console.error(error);
                setError('Unable to load categories.');
            } finally {
                setCategoryLoading(false);
            }
        };

        fetchCategories();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Submit service
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setSuccess('');

        try {
            setLoading(true);

            const response = await API.post(
                '/services/serviceadd',
                {
                    ...formData,
                    price: Number(formData.price)
                }
            );

            setSuccess(
                response.data.message || 'Service added successfully!'
            );

            setFormData({
                categoryId: '',
                serviceName: '',
                description: '',
                price: '',
                location: '',
                serviceImage: ''
            });

        } catch (error) {
            console.error(error);

            setError(
                error.response?.data?.message ||
                'Failed to add service. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#fcfaf7] p-5 md:p-10">

            {/* Header */}
            <div className="flex items-center gap-4 mb-8">

                <button
                    onClick={() => navigate('/provider-dashboard')}
                    className="bg-white p-3 rounded-lg shadow-sm text-[#a77b69]"
                >
                    <FaArrowLeft />
                </button>

                <div>
                    <h1 className="text-3xl md:text-4xl text-[#302925]">
                        Add New Service
                    </h1>

                    <p className="text-gray-500 mt-2">
                        List your wedding service on WedMate.
                    </p>
                </div>

            </div>

            {/* Form Container */}
            <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-[#eee7e1] p-6 md:p-10">

                <div className="mb-8">
                    <h2 className="text-2xl font-semibold text-[#302925]">
                        Service Information
                    </h2>

                    <p className="text-gray-500 text-sm mt-2">
                        Provide the details of your wedding service.
                    </p>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-5">
                        {error}
                    </div>
                )}

                {/* Success Message */}
                {success && (
                    <div className="bg-green-50 text-green-700 p-4 rounded-lg mb-5">
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Service Name */}
                    <div>
                        <label className="block text-sm font-medium text-[#302925] mb-2">
                            Service Name *
                        </label>

                        <input
                            type="text"
                            name="serviceName"
                            value={formData.serviceName}
                            onChange={handleChange}
                            placeholder="Eg: Bridal Makeup"
                            required
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#a77b69]"
                        />
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block text-sm font-medium text-[#302925] mb-2">
                            Service Category *
                        </label>

                        <select
                            name="categoryId"
                            value={formData.categoryId}
                            onChange={handleChange}
                            required
                            disabled={categoryLoading}
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#a77b69] bg-white"
                        >
                            <option value="">
                                {categoryLoading
                                    ? 'Loading categories...'
                                    : 'Select a category'}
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

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-[#302925] mb-2">
                            Description *
                        </label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe your service..."
                            rows="5"
                            required
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#a77b69] resize-none"
                        />
                    </div>

                    {/* Price and Location */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className="block text-sm font-medium text-[#302925] mb-2">
                                Price (₹) *
                            </label>

                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="Eg: 15000"
                                min="0"
                                step="0.01"
                                required
                                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#a77b69]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#302925] mb-2">
                                Location *
                            </label>

                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="Eg: Wayanad, Kerala"
                                required
                                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#a77b69]"
                            />
                        </div>

                    </div>

                    {/* Service Image URL */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-[#302925] mb-2">
                            <FaImage className="text-[#a77b69]" />
                            Service Image URL
                        </label>

                        <input
                            type="url"
                            name="serviceImage"
                            value={formData.serviceImage}
                            onChange={handleChange}
                            placeholder="https://example.com/image.jpg"
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#a77b69]"
                        />

                        <p className="text-xs text-gray-400 mt-2">
                            Paste a valid image URL. This field is optional.
                        </p>
                    </div>

                    {/* Image Preview */}
                    {formData.serviceImage && (
                        <div>
                            <p className="text-sm font-medium text-[#302925] mb-2">
                                Image Preview
                            </p>

                            <img
                                src={formData.serviceImage}
                                alt="Service preview"
                                className="w-full h-52 object-cover rounded-xl"
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                }}
                            />
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading || categoryLoading || categories.length === 0}
                        className="w-full bg-[#a77b69] text-white py-3 rounded-lg font-semibold hover:bg-[#916653] transition disabled:opacity-50"
                    >
                        {loading ? (
                            'Adding Service...'
                        ) : (
                            <span className="flex items-center justify-center gap-2">
                                <FaPlus />
                                Add Service
                            </span>
                        )}
                    </button>

                </form>
            </div>
        </div>
    );
}

export default AddService;
