
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    FaCalendarAlt,
    FaClock,
    FaMapMarkerAlt,
    FaTimes,
    FaArrowLeft
} from 'react-icons/fa';
import API from '../services/api';

function CustomerBookings() {
    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const fetchBookings = async () => {
        try {
            setLoading(true);

            const response = await API.get('/bookings/customer');

            setBookings(response.data.bookings || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load your bookings'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const cancelBooking = async (bookingId) => {
        const confirmCancel = window.confirm(
            'Are you sure you want to cancel this booking?'
        );

        if (!confirmCancel) return;

        try {
            await API.put(`/bookings/cancel/${bookingId}`);

            setMessage('Booking cancelled successfully!');
            setError('');

            fetchBookings();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to cancel booking'
            );
            setMessage('');
        }
    };

    const getStatusStyle = (status) => {
        const styles = {
            pending: 'bg-amber-100 text-amber-700',
            confirmed: 'bg-green-100 text-green-700',
            rejected: 'bg-red-100 text-red-700',
            cancelled: 'bg-gray-200 text-gray-700',
            completed: 'bg-blue-100 text-blue-700'
        };

        return styles[status] || 'bg-gray-100 text-gray-700';
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    return (
        <div className="min-h-screen bg-[#fcfaf7] px-4 py-8 md:px-10">

            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <button
                    onClick={() => navigate('/customer-dashboard')}
                    className="mb-6 flex items-center gap-2 text-[#a77b69] hover:text-[#805c4e]"
                >
                    <FaArrowLeft />
                    Back to Dashboard
                </button>

                <div className="mb-8">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#a77b69]">
                        Your wedding journey
                    </p>

                    <h1 className="text-3xl font-bold text-[#302925] md:text-4xl">
                        My Bookings
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Manage and track all your wedding service bookings.
                    </p>
                </div>

                {/* Messages */}
                {message && (
                    <div className="mb-5 rounded-lg bg-green-100 p-3 text-green-700">
                        {message}
                    </div>
                )}

                {error && (
                    <div className="mb-5 rounded-lg bg-red-100 p-3 text-red-700">
                        {error}
                    </div>
                )}

                {/* Loading */}
                {loading ? (
                    <div className="py-20 text-center text-gray-500">
                        Loading your bookings...
                    </div>
                ) : bookings.length === 0 ? (

                    /* Empty State */
                    <div className="rounded-2xl border border-[#eee5dc] bg-white px-6 py-16 text-center shadow-sm">

                        <FaCalendarAlt className="mx-auto mb-5 text-5xl text-[#c6a99b]" />

                        <h2 className="text-2xl font-semibold text-[#302925]">
                            No bookings yet
                        </h2>

                        <p className="mx-auto mt-3 max-w-md text-gray-500">
                            You haven't booked any wedding services yet.
                            Explore our services and find the perfect vendors
                            for your special day.
                        </p>

                        <button
                            onClick={() => navigate('/services')}
                            className="mt-6 rounded-full bg-[#a77b69] px-7 py-3 font-semibold text-white hover:bg-[#8f6859]"
                        >
                            Explore Services
                        </button>
                    </div>

                ) : (

                    /* Booking List */
                    <div className="space-y-5">

                        {bookings.map((booking) => (

                            <div
                                key={booking._id}
                                className="overflow-hidden rounded-2xl border border-[#eee5dc] bg-white shadow-sm"
                            >

                                <div className="flex flex-col gap-5 p-5 md:flex-row md:p-6">

                                    {/* Service Image */}
                                    <div className="h-48 w-full overflow-hidden rounded-xl bg-[#f4eee9] md:h-40 md:w-52 md:shrink-0">

                                        {booking.serviceId?.serviceImage ? (
                                            <img
                                                src={booking.serviceId.serviceImage}
                                                alt={booking.serviceId.serviceName}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center text-[#a77b69]">
                                                No Image
                                            </div>
                                        )}

                                    </div>

                                    {/* Booking Details */}
                                    <div className="flex-1">

                                        <div className="flex flex-wrap items-start justify-between gap-3">

                                            <div>
                                                <h2 className="text-xl font-bold text-[#302925]">
                                                    {booking.serviceId?.serviceName || 'Service unavailable'}
                                                </h2>

                                                <p className="mt-1 text-sm text-gray-500">
                                                    Provider: {booking.providerId?.businessName || booking.providerId?.username || 'N/A'}
                                                </p>
                                            </div>

                                            <span className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize ${getStatusStyle(booking.status)}`}>
                                                {booking.status}
                                            </span>

                                        </div>

                                        <div className="mt-5 grid gap-3 text-sm text-gray-600 sm:grid-cols-2">

                                            <p className="flex items-center gap-2">
                                                <FaCalendarAlt className="text-[#a77b69]" />
                                                {formatDate(booking.bookingDate)}
                                            </p>

                                            <p className="flex items-center gap-2">
                                                <FaClock className="text-[#a77b69]" />
                                                {booking.startTime} - {booking.endTime}
                                            </p>

                                            <p className="flex items-center gap-2">
                                                <FaMapMarkerAlt className="text-[#a77b69]" />
                                                {booking.serviceId?.location || 'Location unavailable'}
                                            </p>

                                            <p className="font-semibold text-[#302925]">
                                                Total: ₹{booking.totalPrice}
                                            </p>

                                        </div>

                                        {booking.customerMessage && (
                                            <p className="mt-3 text-sm text-gray-500">
                                                Message: {booking.customerMessage}
                                            </p>
                                        )}

                                        {/* Cancel Button */}
                                        {['pending', 'confirmed'].includes(booking.status) && (

                                            <button
                                                onClick={() => cancelBooking(booking._id)}
                                                className="mt-5 flex items-center gap-2 rounded-full border border-red-200 px-5 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                                            >
                                                <FaTimes />
                                                Cancel Booking
                                            </button>

                                        )}

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>
        </div>
    );
}

export default CustomerBookings;
