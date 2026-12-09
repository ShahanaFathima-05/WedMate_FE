
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
    FaArrowLeft,
    FaPlus,
    FaEdit,
    FaTrash,
    FaMapMarkerAlt,
    FaRupeeSign,
    FaBriefcase
} from 'react-icons/fa';

import API from '../services/api';

function MyServices() {
    const navigate = useNavigate();

    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [deletingId, setDeletingId] = useState('');

    // Fetch provider services
    const fetchServices = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await API.get('/services/my-services');

            setServices(response.data.services || []);

        } catch (error) {
            console.error(error);

            setError(
                error.response?.data?.message ||
                'Unable to fetch your services.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchServices();
    }, []);

    // Delete service
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this service?'
        );

        if (!confirmDelete) return;

        try {
            setDeletingId(id);

            await API.delete(`/services/delete/${id}`);

            setServices((previousServices) =>
                previousServices.filter((service) => service._id !== id)
            );

            alert('Service deleted successfully!');

        } catch (error) {
            console.error(error);

            alert(
                error.response?.data?.message ||
                'Failed to delete service.'
            );
        } finally {
            setDeletingId('');
        }
    };

    return (
        <div className="min-h-screen bg-[#fcfaf7] p-5 md:p-10">

            {/* Header */}
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">

                <div className="flex items-center gap-4">

                    <button
                        onClick={() => navigate('/provider-dashboard')}
                        className="bg-white p-3 rounded-lg shadow-sm text-[#a77b69]"
                    >
                        <FaArrowLeft />
                    </button>

                    <div>
                        <h1 className="text-3xl md:text-4xl text-[#302925]">
                            My Services
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Manage the wedding services you offer.
                        </p>
                    </div>

                </div>

                <button
                    onClick={() => navigate('/provider/add-service')}
                    className="flex items-center gap-2 bg-[#a77b69] text-white px-5 py-3 rounded-lg hover:bg-[#916653] transition"
                >
                    <FaPlus />
                    Add Service
                </button>

            </div>

            {/* Service Count */}
            <div className="bg-white border border-[#eee7e1] rounded-xl p-5 mb-7 flex items-center gap-4">

                <div className="bg-[#f5ebe6] text-[#a77b69] p-4 rounded-full text-xl">
                    <FaBriefcase />
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Total Services
                    </p>

                    <h2 className="text-2xl font-semibold text-[#302925]">
                        {services.length}
                    </h2>
                </div>

            </div>

            {/* Loading */}
            {loading && (
                <div className="text-center py-16 text-gray-500">
                    Loading your services...
                </div>
            )}

            {/* Error */}
            {!loading && error && (
                <div className="bg-red-50 text-red-600 p-5 rounded-xl text-center">
                    <p>{error}</p>

                    <button
                        onClick={fetchServices}
                        className="mt-3 underline font-semibold"
                    >
                        Try Again
                    </button>
                </div>
            )}

            {/* Empty State */}
            {!loading && !error && services.length === 0 && (
                <div className="bg-white rounded-xl border border-[#eee7e1] text-center py-16 px-5">

                    <FaBriefcase className="text-5xl text-gray-300 mx-auto mb-5" />

                    <h3 className="text-xl font-semibold text-[#302925]">
                        No Services Added Yet
                    </h3>

                    <p className="text-gray-500 mt-2">
                        Start listing your wedding services on WedMate.
                    </p>

                    <button
                        onClick={() => navigate('/provider/add-service')}
                        className="mt-6 bg-[#a77b69] text-white px-6 py-3 rounded-lg"
                    >
                        Add Your First Service
                    </button>

                </div>
            )}

            {/* Services Grid */}
            {!loading && !error && services.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                    {services.map((service) => (
                        <div
                            key={service._id}
                            className="bg-white rounded-xl overflow-hidden border border-[#eee7e1] shadow-sm hover:shadow-md transition"
                        >

                            {/* Service Image */}
                            {service.serviceImage ? (
                                <img
                                    src={service.serviceImage}
                                    alt={service.serviceName}
                                    className="w-full h-52 object-cover"
                                />
                            ) : (
                                <div className="w-full h-52 bg-[#f5ebe6] flex items-center justify-center">
                                    <FaBriefcase className="text-5xl text-[#c6a99b]" />
                                </div>
                            )}

                            {/* Service Details */}
                            <div className="p-5">

                                <div className="flex justify-between items-start gap-3">

                                    <h3 className="text-xl font-semibold text-[#302925]">
                                        {service.serviceName}
                                    </h3>

                                    <span className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full">
                                        {service.isAvailable ? 'Available' : 'Unavailable'}
                                    </span>

                                </div>

                                <p className="text-sm text-[#a77b69] mt-2">
                                    {service.categoryId?.categoryName || 'Category'}
                                </p>

                                <p className="text-gray-500 text-sm mt-3 line-clamp-2">
                                    {service.description}
                                </p>

                                <div className="flex items-center gap-2 text-gray-600 mt-4 text-sm">
                                    <FaMapMarkerAlt className="text-[#a77b69]" />
                                    {service.location}
                                </div>

                                <div className="flex items-center gap-1 text-[#a77b69] font-semibold text-xl mt-4">
                                    <FaRupeeSign />
                                    {service.price}
                                </div>

                                {/* Actions */}
                                <div className="flex gap-3 mt-5 pt-4 border-t border-gray-100">

                                    <button
                                        onClick={() => navigate(`/provider/edit-service/${service._id}`)}
                                        className="flex-1 flex items-center justify-center gap-2 border border-[#a77b69] text-[#a77b69] py-2 rounded-lg hover:bg-[#f5ebe6] transition"
                                    >
                                        <FaEdit />
                                        Edit
                                    </button>

                                    <button
                                        disabled={deletingId === service._id}
                                        onClick={() => handleDelete(service._id)}
                                        className="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-600 py-2 rounded-lg hover:bg-red-100 transition disabled:opacity-50"
                                    >
                                        <FaTrash />
                                        {deletingId === service._id ? 'Deleting...' : 'Delete'}
                                    </button>

                                </div>

                            </div>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default MyServices;
