
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FaArrowLeft, FaSave } from 'react-icons/fa';

import API from '../services/api';

function EditService() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [categories, setCategories] = useState([]);

    const [formData, setFormData] = useState({
        categoryId: '',
        serviceName: '',
        description: '',
        price: '',
        location: '',
        serviceImage: ''
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Fetch service details and categories
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                setError('');

                const [serviceResponse, categoryResponse] =
                    await Promise.all([
                        API.get('/services/my-services'),
                        API.get('/categories/active')
                    ]);

                const services = serviceResponse.data.services || [];

                const selectedService = services.find(
                    (service) => service._id === id
                );

                if (!selectedService) {
                    setError('Service not found.');
                    return;
                }

                setCategories(categoryResponse.data.categories || []);

                setFormData({
                    categoryId: selectedService.categoryId?._id || '',
                    serviceName: selectedService.serviceName || '',
                    description: selectedService.description || '',
                    price: selectedService.price ?? '',
                    location: selectedService.location || '',
                    serviceImage: selectedService.serviceImage || ''
                });

            } catch (error) {
                console.error(error);

                setError(
                    error.response?.data?.message ||
                    'Unable to load service details.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // Update service
    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
        setError('');
        setSuccess('');

        try {
            const response = await API.put(
                `/services/update/${id}`,
                {
                    ...formData,
                    price: Number(formData.price)
                }
            );

            setSuccess(
                response.data.message ||
                'Service updated successfully!'
            );

            setTimeout(() => {
                navigate('/provider/services');
            }, 1200);

        } catch (error) {
            console.error(error);

            setError(
                error.response?.data?.message ||
                'Failed to update service.'
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#fcfaf7]">
                <p className="text-gray-500">Loading service details...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#fcfaf7] p-5 md:p-10">

            {/* Header */}
            <div className="flex items-center gap-4 mb-8">

                <button
                    onClick={() => navigate('/provider/services')}
                    className="bg-white p-3 rounded-lg shadow-sm text-[#a77b69]"
                >
                    <FaArrowLeft />
                </button>

                <div>
                    <h1 className="text-3xl md:text-4xl text-[#302925]">
                        Edit Service
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Update your wedding service details.
                    </p>
                </div>

            </div>

            {/* Form */}
            <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-[#eee7e1] p-6 md:p-10">

                <h2 className="text-2xl font-semibold text-[#302925] mb-6">
                    Service Information
                </h2>

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-5">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="bg-green-50 text-green-700 p-4 rounded-lg mb-5">
                        {success}
                    </div>
                )}

                {!error || formData.serviceName ? (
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
                                required
                                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#a77b69]"
                            />
                        </div>

                        {/* Category */}
                        <div>
                            <label className="block text-sm font-medium text-[#302925] mb-2">
                                Category *
                            </label>

                            <select
                                name="categoryId"
                                value={formData.categoryId}
                                onChange={handleChange}
                                required
                                className="w-full border border-gray-200 rounded-lg px-4 py-3 bg-white outline-none focus:border-[#a77b69]"
                            >
                                <option value="">Select category</option>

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
                                rows="5"
                                required
                                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#a77b69] resize-none"
                            />
                        </div>

                        {/* Price */}
                        <div>
                            <label className="block text-sm font-medium text-[#302925] mb-2">
                                Price (₹) *
                            </label>

                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                min="0"
                                step="0.01"
                                required
                                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#a77b69]"
                            />
                        </div>

                        {/* Location */}
                        <div>
                            <label className="block text-sm font-medium text-[#302925] mb-2">
                                Location *
                            </label>

                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                required
                                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#a77b69]"
                            />
                        </div>

                        {/* Image URL */}
                        <div>
                            <label className="block text-sm font-medium text-[#302925] mb-2">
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
                        </div>

                        {/* Image Preview */}
                        {formData.serviceImage && (
                            <img
                                src={formData.serviceImage}
                                alt="Service preview"
                                className="w-full h-52 object-cover rounded-xl"
                            />
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={saving}
                            className="w-full bg-[#a77b69] text-white py-3 rounded-lg font-semibold hover:bg-[#916653] transition disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            <FaSave />
                            {saving ? 'Updating...' : 'Update Service'}
                        </button>

                    </form>
                ) : null}

            </div>
        </div>
    );
}

export default EditService;
