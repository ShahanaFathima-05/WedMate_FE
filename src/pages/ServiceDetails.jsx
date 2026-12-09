
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaCalendarAlt, FaClock, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

function ServiceDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [service, setService] = useState(null);
    const [availability, setAvailability] = useState([]);

    const [selectedDate, setSelectedDate] = useState('');
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [customerMessage, setCustomerMessage] = useState('');

    const [loading, setLoading] = useState(true);
    const [bookingLoading, setBookingLoading] = useState(false);
    const [error, setError] = useState('');

    // Fetch service details
    const fetchService = async () => {
        try {
            const response = await API.get(`/services/${id}`);
            setService(response.data.service || response.data);
        } catch (error) {
            console.error(error);
            setError('Unable to load service details.');
        }
    };

    // Fetch available dates and slots
    const fetchAvailability = async () => {
        try {
            const response = await API.get(`/availability/service/${id}`);
            setAvailability(response.data.availability || []);
        } catch (error) {
            console.error(error);
            setAvailability([]);
        }
    };

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            await Promise.all([fetchService(), fetchAvailability()]);
            setLoading(false);
        };

        loadData();
    }, [id]);

    // Select date
    const handleDateChange = (dateId) => {
        setSelectedDate(dateId);
        setSelectedSlot(null);
    };

    // Book service
    const handleBooking = async () => {
        if (!user) {
            alert('Please login to book a service.');
            navigate('/login');
            return;
        }

        if (user.role !== 'customer') {
            alert('Only customers can book services.');
            return;
        }

        if (!selectedDate || !selectedSlot) {
            alert('Please select a date and time slot.');
            return;
        }

        try {
            setBookingLoading(true);

            await API.post('/bookings/create', {
                serviceId: id,
                availabilityId: selectedDate,
                startTime: selectedSlot.startTime,
                customerMessage
            });

            alert('Booking request sent successfully!');
            navigate('/customer/bookings');

        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || 'Booking failed. Please try again.');
            await fetchAvailability();
            setSelectedSlot(null);
        } finally {
            setBookingLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-[#a77b69]">
                Loading service details...
            </div>
        );
    }

    if (!service) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <h2 className="text-2xl font-semibold">Service Not Found</h2>
                <button
                    onClick={() => navigate('/services')}
                    className="bg-[#a77b69] text-white px-5 py-2 rounded-lg"
                >
                    Back to Services
                </button>
            </div>
        );
    }

    const selectedAvailability = availability.find(
        (item) => item._id === selectedDate
    );

    return (
        <div className="min-h-screen bg-[#fcfaf7] py-10 px-4">

            <div className="max-w-6xl mx-auto">

                {/* Back Button */}
                <button
                    onClick={() => navigate('/services')}
                    className="flex items-center gap-2 text-[#8b6b5d] mb-6 hover:text-[#60483d]"
                >
                    <FaArrowLeft />
                    Back to Services
                </button>

                {/* Service Details */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                    {/* Service Image */}
                    <div>
                        <img
                            src={service.serviceImage || 'https://placehold.co/800x600?text=Wedding+Service'}
                            alt={service.serviceName}
                            className="w-full h-[420px] object-cover rounded-2xl shadow-lg"
                        />
                    </div>

                    {/* Service Information */}
                    <div className="flex flex-col justify-center">

                        <span className="text-sm uppercase tracking-widest text-[#a77b69] font-semibold mb-3">
                            {service.categoryId?.categoryName || 'Wedding Service'}
                        </span>

                        <h1 className="text-4xl font-semibold text-[#302925] mb-4">
                            {service.serviceName}
                        </h1>

                        <p className="text-gray-600 leading-7 mb-6">
                            {service.description}
                        </p>

                        <div className="flex items-center gap-3 text-gray-600 mb-4">
                            <FaMapMarkerAlt className="text-[#a77b69]" />
                            {service.location}
                        </div>

                        <div className="border-t border-b border-[#e8ddd5] py-5 my-3">
                            <p className="text-sm text-gray-500 mb-1">
                                Service Price
                            </p>

                            <h2 className="text-3xl font-bold text-[#a77b69]">
                                ₹{service.price}
                            </h2>
                        </div>

                        {/* Provider Details */}
                        <div className="bg-white p-5 rounded-xl shadow-sm mt-3">
                            <h3 className="font-semibold text-lg mb-3">
                                Service Provider
                            </h3>

                            <p className="text-gray-700">
                                {service.providerId?.businessName ||
                                    service.providerId?.username ||
                                    'Provider'}
                            </p>

                            {service.providerId?.phone && (
                                <p className="text-gray-500 mt-2">
                                    Phone: {service.providerId.phone}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Availability and Booking */}
                <div className="mt-14 bg-white rounded-2xl shadow-sm p-6 md:p-10">

                    <div className="mb-8">
                        <span className="text-sm uppercase tracking-widest text-[#a77b69]">
                            Make a Reservation
                        </span>

                        <h2 className="text-3xl font-semibold text-[#302925] mt-2">
                            Check Availability
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Select your preferred date and available time slot.
                        </p>
                    </div>

                    {availability.length === 0 ? (
                        <div className="bg-[#fcfaf7] p-6 rounded-xl text-center">
                            <FaCalendarAlt className="text-3xl text-[#a77b69] mx-auto mb-3" />
                            <p className="text-gray-600">
                                No available dates for this service currently.
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* Available Dates */}
                            <h3 className="font-semibold text-lg mb-4">
                                <FaCalendarAlt className="inline mr-2 text-[#a77b69]" />
                                Select Date
                            </h3>

                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-8">
                                {availability.map((item) => (
                                    <button
                                        key={item._id}
                                        onClick={() => handleDateChange(item._id)}
                                        className={`p-4 rounded-xl border transition ${
                                            selectedDate === item._id
                                                ? 'bg-[#a77b69] text-white border-[#a77b69]'
                                                : 'bg-[#fcfaf7] border-[#eaded5] text-gray-700 hover:border-[#a77b69]'
                                        }`}
                                    >
                                        {new Date(item.date).toLocaleDateString('en-IN', {
                                            day: 'numeric',
                                            month: 'short',
                                            year: 'numeric'
                                        })}
                                    </button>
                                ))}
                            </div>

                            {/* Available Time Slots */}
                            {selectedAvailability && (
                                <>
                                    <h3 className="font-semibold text-lg mb-4">
                                        <FaClock className="inline mr-2 text-[#a77b69]" />
                                        Select Time Slot
                                    </h3>

                                    <div className="flex flex-wrap gap-3 mb-8">
                                        {selectedAvailability.timeSlots
                                            .filter((slot) => !slot.isBooked)
                                            .map((slot, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => setSelectedSlot(slot)}
                                                    className={`px-5 py-3 rounded-lg border transition ${
                                                        selectedSlot?.startTime === slot.startTime
                                                            ? 'bg-[#a77b69] text-white border-[#a77b69]'
                                                            : 'bg-[#fcfaf7] border-[#eaded5] text-gray-700 hover:border-[#a77b69]'
                                                    }`}
                                                >
                                                    {slot.startTime} - {slot.endTime}
                                                </button>
                                            ))}
                                    </div>

                                    {selectedAvailability.timeSlots.every(
                                        (slot) => slot.isBooked
                                    ) && (
                                        <p className="text-red-500 mb-6">
                                            All time slots are booked for this date.
                                        </p>
                                    )}
                                </>
                            )}

                            {/* Customer Message */}
                            <div className="mb-6">
                                <label className="block font-semibold mb-2">
                                    Message to Provider (Optional)
                                </label>

                                <textarea
                                    value={customerMessage}
                                    onChange={(e) => setCustomerMessage(e.target.value)}
                                    rows="4"
                                    placeholder="Write any special requirements..."
                                    className="w-full border border-[#eaded5] rounded-xl p-4 outline-none focus:border-[#a77b69]"
                                />
                            </div>

                            {/* Booking Button */}
                            <button
                                onClick={handleBooking}
                                disabled={!selectedSlot || bookingLoading}
                                className="w-full md:w-auto px-10 py-4 rounded-xl bg-[#a77b69] text-white font-semibold hover:bg-[#8f6555] disabled:opacity-50 disabled:cursor-not-allowed transition"
                            >
                                {bookingLoading ? 'Sending Request...' : 'Book This Service'}
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ServiceDetails;
