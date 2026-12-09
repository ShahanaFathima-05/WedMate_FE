
import { useEffect, useState } from 'react';
import {
    FaSearch,
    FaSyncAlt,
    FaStore,
    FaMapMarkerAlt,
    FaCheckCircle,
    FaTimesCircle
} from 'react-icons/fa';

import API from '../services/api';

function AdminServices() {
    const [services, setServices] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch all services
    const fetchServices = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await API.get('/services/admin/all');
            setServices(response.data.services || []);

        } catch (error) {
            console.error(error);
            setError(
                error.response?.data?.message ||
                'Unable to fetch services.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchServices();
    }, []);

    // Activate or deactivate service
    const handleStatus = async (service) => {
        const newStatus = !service.isAvailable;

        const action = newStatus ? 'activate' : 'deactivate';

        if (!window.confirm(`Are you sure you want to ${action} this service?`)) {
            return;
        }

        try {
            await API.put(`/services/admin/status/${service._id}`, {
                isAvailable: newStatus
            });

            fetchServices();

        } catch (error) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                'Unable to update service status.'
            );
        }
    };

    // Search services
    const filteredServices = services.filter((service) => {
        const searchValue = search.toLowerCase();

        return (
            service.serviceName?.toLowerCase().includes(searchValue) ||
            service.providerId?.username?.toLowerCase().includes(searchValue) ||
            service.providerId?.businessName?.toLowerCase().includes(searchValue) ||
            service.categoryId?.categoryName?.toLowerCase().includes(searchValue) ||
            service.location?.toLowerCase().includes(searchValue)
        );
    });

    const activeServices = services.filter(
        (service) => service.isAvailable
    ).length;

    const inactiveServices = services.length - activeServices;

    return (
        <div className="min-h-screen bg-[#fcfaf7] p-5 md:p-10">

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">

                <div>
                    <p className="text-sm font-semibold tracking-widest text-[#a77b69]">
                        ADMIN PANEL
                    </p>

                    <h1 className="text-3xl font-semibold text-[#302925] mt-2">
                        Service Management
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Manage all wedding services listed on WedMate.
                    </p>
                </div>

                <button
                    onClick={fetchServices}
                    className="flex items-center justify-center gap-2 px-5 py-3 border border-[#a77b69] text-[#a77b69] rounded-lg hover:bg-[#f4e9e2]"
                >
                    <FaSyncAlt />
                    Refresh
                </button>

            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">

                <div className="bg-white p-6 rounded-xl border border-[#f0e7e1] shadow-sm">
                    <p className="text-gray-500 text-sm">Total Services</p>
                    <h2 className="text-3xl font-bold text-[#302925] mt-2">
                        {services.length}
                    </h2>
                </div>

                <div className="bg-white p-6 rounded-xl border border-[#f0e7e1] shadow-sm">
                    <p className="text-gray-500 text-sm">Active Services</p>
                    <h2 className="text-3xl font-bold text-green-600 mt-2">
                        {activeServices}
                    </h2>
                </div>

                <div className="bg-white p-6 rounded-xl border border-[#f0e7e1] shadow-sm">
                    <p className="text-gray-500 text-sm">Inactive Services</p>
                    <h2 className="text-3xl font-bold text-red-500 mt-2">
                        {inactiveServices}
                    </h2>
                </div>

            </div>

            {/* Search */}
            <div className="bg-white p-4 rounded-xl border border-[#f0e7e1] mb-6">
                <div className="relative">

                    <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by service, provider, category or location..."
                        className="w-full pl-12 pr-4 py-3 border border-[#eaded5] rounded-lg outline-none focus:border-[#a77b69]"
                    />

                </div>
            </div>

            {/* Loading */}
            {loading && (
                <p className="text-center py-10 text-[#a77b69]">
                    Loading services...
                </p>
            )}

            {/* Error */}
            {!loading && error && (
                <div className="bg-red-50 text-red-600 p-5 rounded-xl">
                    {error}
                </div>
            )}

            {/* Services */}
            {!loading && !error && (
                filteredServices.length > 0 ? (

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                        {filteredServices.map((service) => (
                            <div
                                key={service._id}
                                className="bg-white rounded-2xl border border-[#f0e7e1] shadow-sm overflow-hidden"
                            >

                                {/* Image */}
                                <div className="h-48 bg-[#f4e9e2]">

                                    {service.serviceImage ? (
                                        <img
                                            src={service.serviceImage}
                                            alt={service.serviceName}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-[#a77b69]">
                                            <FaStore size={45} />
                                        </div>
                                    )}

                                </div>

                                <div className="p-5">

                                    <div className="flex justify-between items-start gap-3">

                                        <div>
                                            <h2 className="text-xl font-semibold text-[#302925]">
                                                {service.serviceName}
                                            </h2>

                                            <p className="text-sm text-[#a77b69] mt-1">
                                                {service.categoryId?.categoryName || 'No category'}
                                            </p>
                                        </div>

                                        <span className={`text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap ${
                                            service.isAvailable
                                                ? 'bg-green-100 text-green-700'
                                                : 'bg-red-100 text-red-600'
                                        }`}>
                                            {service.isAvailable ? 'Active' : 'Inactive'}
                                        </span>

                                    </div>

                                    <p className="text-gray-500 text-sm mt-3 line-clamp-2">
                                        {service.description}
                                    </p>

                                    <div className="mt-4 space-y-2 text-sm text-gray-600">

                                        <p>
                                            <strong>Provider:</strong>{' '}
                                            {service.providerId?.businessName ||
                                                service.providerId?.username ||
                                                'Unknown'}
                                        </p>

                                        <p>
                                            <strong>Category:</strong>{' '}
                                            {service.categoryId?.categoryName || 'N/A'}
                                        </p>

                                        <p className="flex items-center gap-2">
                                            <FaMapMarkerAlt className="text-[#a77b69]" />
                                            {service.location}
                                        </p>

                                        <p className="font-bold text-[#a77b69] text-lg">
                                            ₹{Number(service.price).toLocaleString('en-IN')}
                                        </p>

                                    </div>

                                    <div className="border-t border-[#eee5df] mt-5 pt-4">

                                        <button
                                            onClick={() => handleStatus(service)}
                                            className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-semibold ${
                                                service.isAvailable
                                                    ? 'bg-red-50 text-red-600 hover:bg-red-100'
                                                    : 'bg-green-50 text-green-700 hover:bg-green-100'
                                            }`}
                                        >
                                            {service.isAvailable ? (
                                                <>
                                                    <FaTimesCircle />
                                                    Deactivate Service
                                                </>
                                            ) : (
                                                <>
                                                    <FaCheckCircle />
                                                    Activate Service
                                                </>
                                            )}
                                        </button>

                                    </div>

                                </div>

                            </div>
                        ))}

                    </div>

                ) : (
                    <div className="bg-white p-12 rounded-2xl text-center">
                        <FaStore className="text-4xl text-[#a77b69] mx-auto mb-4" />

                        <h3 className="text-xl font-semibold text-[#302925]">
                            No Services Found
                        </h3>

                        <p className="text-gray-500 mt-2">
                            No services match your search.
                        </p>
                    </div>
                )
            )}

        </div>
    );
}

export default AdminServices;
