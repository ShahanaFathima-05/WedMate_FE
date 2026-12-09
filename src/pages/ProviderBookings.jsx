
import { useEffect, useState } from 'react';
import API from '../services/api';
import {
    FaCalendarAlt,
    FaClock,
    FaMapMarkerAlt,
    FaCheck,
    FaTimes,
    FaClipboardList
} from 'react-icons/fa';

function ProviderBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState('');

    const fetchBookings = async () => {
        try {
            const response = await API.get('/provider/bookings');
            setBookings(response.data.bookings || []);
        } catch (error) {
            console.error('Booking fetch error:', error);
            alert(error.response?.data?.message || 'Unable to load bookings');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const updateBooking = async (id, action) => {
        try {
            setUpdating(id);

            await API.put(`/bookings/${action}/${id}`);

            alert(`Booking ${action}ed successfully!`);
            await fetchBookings();

        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || 'Unable to update booking');
        } finally {
            setUpdating('');
        }
    };

    const getStatusStyle = (status) => {
        const styles = {
            pending: 'bg-yellow-100 text-yellow-700',
            confirmed: 'bg-green-100 text-green-700',
            rejected: 'bg-red-100 text-red-700',
            cancelled: 'bg-gray-100 text-gray-700',
            completed: 'bg-blue-100 text-blue-700'
        };

        return styles[status] || 'bg-gray-100 text-gray-700';
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-[#a77b69]">
                Loading bookings...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#fcfaf7] px-4 py-10">

            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <div className="mb-8">
                    <p className="text-sm uppercase tracking-widest text-[#a77b69] font-semibold">
                        Provider Dashboard
                    </p>

                    <h1 className="text-3xl font-bold text-[#302925] mt-2">
                        Booking Management
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Manage your customer booking requests.
                    </p>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">

                    <div className="bg-white p-6 rounded-2xl shadow-sm">
                        <p className="text-gray-500">Total Bookings</p>
                        <h2 className="text-3xl font-bold mt-2 text-[#302925]">
                            {bookings.length}
                        </h2>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm">
                        <p className="text-gray-500">Pending Requests</p>
                        <h2 className="text-3xl font-bold mt-2 text-yellow-600">
                            {bookings.filter(b => b.status === 'pending').length}
                        </h2>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm">
                        <p className="text-gray-500">Confirmed Bookings</p>
                        <h2 className="text-3xl font-bold mt-2 text-green-600">
                            {bookings.filter(b => b.status === 'confirmed').length}
                        </h2>
                    </div>

                </div>

                {/* Booking List */}
                <div className="space-y-6">

                    {bookings.length === 0 ? (
                        <div className="bg-white rounded-2xl p-12 text-center">
                            <FaClipboardList className="text-4xl text-[#a77b69] mx-auto mb-4" />

                            <h2 className="text-xl font-semibold text-[#302925]">
                                No Bookings Yet
                            </h2>

                            <p className="text-gray-500 mt-2">
                                Customer booking requests will appear here.
                            </p>
                        </div>
                    ) : (

                        bookings.map((booking) => (

                            <div
                                key={booking._id}
                                className="bg-white rounded-2xl shadow-sm p-6"
                            >

                                <div className="flex flex-col md:flex-row justify-between gap-4 mb-5">

                                    <div>
                                        <h2 className="text-xl font-semibold text-[#302925]">
                                            {booking.serviceId?.serviceName || 'Wedding Service'}
                                        </h2>

                                        <p className="text-sm text-gray-500 mt-1">
                                            Booking ID: {booking._id}
                                        </p>
                                    </div>

                                    <span className={`px-4 py-2 rounded-full text-sm font-semibold capitalize h-fit ${getStatusStyle(booking.status)}`}>
                                        {booking.status}
                                    </span>

                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                    {/* Customer Details */}
                                    <div className="bg-[#fcfaf7] p-5 rounded-xl">
                                        <h3 className="font-semibold text-[#302925] mb-3">
                                            Customer Details
                                        </h3>

                                        <p className="text-gray-700">
                                            <strong>Name:</strong> {booking.customerId?.username || 'N/A'}
                                        </p>

                                        <p className="text-gray-600 mt-2">
                                            <strong>Email:</strong> {booking.customerId?.email || 'N/A'}
                                        </p>

                                        <p className="text-gray-600 mt-2">
                                            <strong>Phone:</strong> {booking.customerId?.phone || 'N/A'}
                                        </p>
                                    </div>

                                    {/* Booking Details */}
                                    <div className="bg-[#fcfaf7] p-5 rounded-xl">
                                        <h3 className="font-semibold text-[#302925] mb-3">
                                            Booking Details
                                        </h3>

                                        <p className="flex items-center gap-2 text-gray-600">
                                            <FaCalendarAlt className="text-[#a77b69]" />
                                            {booking.bookingDate
                                                ? new Date(booking.bookingDate).toLocaleDateString('en-IN')
                                                : 'N/A'}
                                        </p>

                                        <p className="flex items-center gap-2 text-gray-600 mt-3">
                                            <FaClock className="text-[#a77b69]" />
                                            {booking.startTime} - {booking.endTime}
                                        </p>

                                        <p className="flex items-center gap-2 text-gray-600 mt-3">
                                            <FaMapMarkerAlt className="text-[#a77b69]" />
                                            {booking.serviceId?.location || 'N/A'}
                                        </p>

                                        <p className="text-[#a77b69] font-bold text-xl mt-4">
                                            ₹{booking.totalPrice}
                                        </p>
                                    </div>

                                </div>

                                {/* Customer Message */}
                                {booking.customerMessage && (
                                    <div className="mt-5 border-l-4 border-[#a77b69] bg-[#fcfaf7] p-4 rounded-r-lg">
                                        <p className="font-semibold text-[#302925]">
                                            Customer Message
                                        </p>

                                        <p className="text-gray-600 mt-1">
                                            {booking.customerMessage}
                                        </p>
                                    </div>
                                )}

                                {/* Actions */}
                                <div className="flex flex-wrap gap-3 mt-6">

                                    {booking.status === 'pending' && (
                                        <>
                                            <button
                                                disabled={updating === booking._id}
                                                onClick={() => updateBooking(booking._id, 'accept')}
                                                className="flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700 disabled:opacity-50"
                                            >
                                                <FaCheck />
                                                Accept
                                            </button>

                                            <button
                                                disabled={updating === booking._id}
                                                onClick={() => updateBooking(booking._id, 'reject')}
                                                className="flex items-center gap-2 bg-red-500 text-white px-5 py-3 rounded-lg hover:bg-red-600 disabled:opacity-50"
                                            >
                                                <FaTimes />
                                                Reject
                                            </button>
                                        </>
                                    )}

                                    {booking.status === 'confirmed' && (
                                        <button
                                            disabled={updating === booking._id}
                                            onClick={() => updateBooking(booking._id, 'complete')}
                                            className="flex items-center gap-2 bg-[#a77b69] text-white px-5 py-3 rounded-lg hover:bg-[#8f6555] disabled:opacity-50"
                                        >
                                            <FaCheck />
                                            Mark as Completed
                                        </button>
                                    )}

                                    {updating === booking._id && (
                                        <p className="text-gray-500 self-center">
                                            Updating...
                                        </p>
                                    )}

                                </div>

                            </div>

                        ))

                    )}

                </div>

            </div>

        </div>
    );
}

export default ProviderBookings;
