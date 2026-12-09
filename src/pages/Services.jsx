
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';
import API from '../services/api';

function Services() {
    const navigate = useNavigate();

    const [services, setServices] = useState([]);
    const [categories, setCategories] = useState([]);

    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch all available services
    const fetchServices = async () => {
        try {
            const response = await API.get('/services/all');

            setServices(
                response.data.services || response.data
            );
        } catch (error) {
            console.error(error);
            setError('Unable to load services. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Fetch active categories
    const fetchCategories = async () => {
        try {
            const response = await API.get('/categories/active');

            setCategories(
                response.data.categories || []
            );
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchServices();
        fetchCategories();
    }, []);

    // Search and category filter
    const filteredServices = services.filter((service) => {
        const matchesSearch = service.serviceName
            ?.toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            selectedCategory === 'all' ||
            service.categoryId?._id === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-[#fcfaf7]">

            {/* Hero Section */}
            <section className="bg-[#f1e7df] py-16 px-4 text-center">

                <p className="text-[#a77b69] uppercase tracking-[4px] text-sm font-semibold mb-4">
                    Make Your Wedding Special
                </p>

                <h1 className="text-4xl md:text-5xl font-semibold text-[#302925] mb-5">
                    Explore Wedding Services
                </h1>

                <p className="text-gray-600 max-w-2xl mx-auto leading-7">
                    Discover trusted wedding professionals and find
                    everything you need to make your special day unforgettable.
                </p>

            </section>

            <div className="max-w-7xl mx-auto px-4 py-12">

                {/* Search and Filter */}
                <div className="flex flex-col md:flex-row gap-4 justify-between mb-10">

                    {/* Search */}
                    <div className="relative w-full md:w-1/2">

                        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                        <input
                            type="text"
                            placeholder="Search wedding services..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 rounded-xl border border-[#eaded5] bg-white outline-none focus:border-[#a77b69]"
                        />

                    </div>

                    {/* Category Filter */}
                    <div className="w-full md:w-64">

                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="w-full px-4 py-4 rounded-xl border border-[#eaded5] bg-white outline-none focus:border-[#a77b69]"
                        >

                            <option value="all">All Categories</option>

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

                {/* Service Count */}
                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-2xl font-semibold text-[#302925]">
                        Available Services
                    </h2>

                    <p className="text-gray-500 text-sm">
                        {filteredServices.length} services found
                    </p>

                </div>

                {/* Loading */}
                {loading && (
                    <div className="text-center py-20 text-[#a77b69]">
                        Loading services...
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div className="text-center py-10 text-red-500">
                        {error}
                    </div>
                )}

                {/* Services Grid */}
                {!loading && !error && (

                    filteredServices.length > 0 ? (

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                            {filteredServices.map((service) => (

                                <div
                                    key={service._id}
                                    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group"
                                >

                                    {/* Image */}
                                    <div className="h-60 overflow-hidden">

                                        <img
                                            src={
                                                service.serviceImage ||
                                                'https://placehold.co/600x400?text=Wedding+Service'
                                            }
                                            alt={service.serviceName}
                                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                        />

                                    </div>

                                    {/* Content */}
                                    <div className="p-6">

                                        <span className="text-xs uppercase tracking-widest text-[#a77b69] font-semibold">
                                            {service.categoryId?.categoryName || 'Wedding Service'}
                                        </span>

                                        <h3 className="text-xl font-semibold text-[#302925] mt-2 mb-3">
                                            {service.serviceName}
                                        </h3>

                                        <p className="text-gray-500 text-sm leading-6 line-clamp-2">
                                            {service.description}
                                        </p>

                                        <div className="flex items-center gap-2 text-gray-500 text-sm mt-4">
                                            <FaMapMarkerAlt className="text-[#a77b69]" />
                                            {service.location}
                                        </div>

                                        <div className="flex justify-between items-center mt-6 pt-5 border-t border-[#eee5df]">

                                            <div>
                                                <p className="text-xs text-gray-400">
                                                    Starting from
                                                </p>

                                                <p className="text-xl font-bold text-[#a77b69]">
                                                    ₹{service.price}
                                                </p>
                                            </div>

                                            <button
                                                onClick={() => navigate(`/services/${service._id}`)}
                                                className="flex items-center gap-2 bg-[#a77b69] text-white px-4 py-3 rounded-lg hover:bg-[#8f6555] transition"
                                            >
                                                View Details
                                                <FaArrowRight />
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>

                    ) : (

                        <div className="text-center py-20 bg-white rounded-2xl">

                            <h3 className="text-2xl font-semibold text-[#302925] mb-3">
                                No Services Found
                            </h3>

                            <p className="text-gray-500">
                                Try another search or select a different category.
                            </p>

                        </div>

                    )

                )}

            </div>

        </div>
    );
}

export default Services;
