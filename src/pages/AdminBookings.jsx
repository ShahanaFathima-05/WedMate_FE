
import { useEffect, useState } from 'react';
import API from '../services/api';
import { FaCalendarCheck, FaSearch } from 'react-icons/fa';

function AdminBookings() {
    const [bookings, setBookings] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchBookings = async () => {
        try {
            const response = await API.get('/bookings/admin/all');
            setBookings(response.data.bookings || []);
        } catch (error) {
            console.error('Error fetching bookings:', error);
            alert(error.response?.data?.message || 'Failed to fetch bookings');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const filteredBookings = bookings.filter((booking) =>
        booking.customerId?.username?.toLowerCase().includes(search.toLowerCase()) ||
        booking.providerId?.businessName?.toLowerCase().includes(search.toLowerCase()) ||
        booking.serviceId?.serviceName?.toLowerCase().includes(search.toLowerCase())
    );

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

    return (
        <div className="min-h-screen bg-[#fcfaf7] p-6 md:p-10">

            <div className="max-w-7xl mx-auto">

                <div className="mb-8">
                    <p className="text-sm text-[#a77b69] font-semibold uppercase tracking-widest">
                        WedMate Administration
                    </p>
                    <h1 className="text-3xl font-bold text-[#302925] mt-2">
                        Booking Management
                    </h1>
                    <p className="text-gray-500 mt-2">
                        View and monitor all wedding service bookings.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <p className="text-gray-500">Total Bookings</p>
                            <FaCalendarCheck className="text-[#a77b69] text-xl" />
                        </div>
                        <h2 className="text-3xl font-bold mt-3 text-[#302925]">
                            {bookings.length}
                        </h2>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                        <p className="text-gray-500">Pending Bookings</p>
                        <h2 className="text-3xl font-bold mt-3 text-yellow-600">
                            {bookings.filter(b => b.status === 'pending').length}
                        </h2>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                        <p className="text-gray-500">Confirmed Bookings</p>
                        <h2 className="text-3xl font-bold mt-3 text-green-600">
                            {bookings.filter(b => b.status === 'confirmed').length}
                        </h2>
                    </div>

                </div>

                <div className="bg-white rounded-2xl shadow-sm p-5">

                    <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
                        <h2 className="text-xl font-semibold text-[#302925]">
                            All Bookings
                        </h2>

                        <div className="relative">
                            <FaSearch className="absolute left-4 top-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search customer, provider or service..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="border border-gray-200 rounded-xl pl-11 pr-4 py-3 w-full md:w-80 outline-none focus:border-[#a77b69]"
                            />
                        </div>
                    </div>

                    {loading ? (
                        <p className="text-center py-10 text-gray-500">
                            Loading bookings...
                        </p>
                    ) : filteredBookings.length === 0 ? (
                        <p className="text-center py-10 text-gray-500">
                            No bookings found.
                        </p>
                    ) : (

                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[900px]">

                                <thead>
                                    <tr className="bg-[#fcfaf7] text-gray-600 text-sm">
                                        <th className="p-4">Customer</th>
                                        <th className="p-4">Provider</th>
                                        <th className="p-4">Service</th>
                                        <th className="p-4">Date & Time</th>
                                        <th className="p-4">Amount</th>
                                        <th className="p-4">Status</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredBookings.map((booking) => (
                                        <tr
                                            key={booking._id}
                                            className="border-b border-gray-100 text-sm"
                                        >
                                            <td className="p-4">
                                                <p className="font-semibold text-[#302925]">
                                                    {booking.customerId?.username || 'N/A'}
                                                </p>
                                                <p className="text-gray-500">
                                                    {booking.customerId?.email || ''}
                                                </p>
                                                <p className="text-gray-400">
                                                    {booking.customerId?.phone || ''}
                                                </p>
                                            </td>

                                            <td className="p-4">
                                                <p className="font-semibold">
                                                    {booking.providerId?.businessName || booking.providerId?.username || 'N/A'}
                                                </p>
                                                <p className="text-gray-500">
                                                    {booking.providerId?.email || ''}
                                                </p>
                                            </td>

                                            <td className="p-4">
                                                {booking.serviceId?.serviceName || 'N/A'}
                                            </td>

                                            <td className="p-4">
                                                <p>
                                                    {booking.bookingDate
                                                        ? new Date(booking.bookingDate).toLocaleDateString()
                                                        : 'N/A'}
                                                </p>
                                                <p className="text-gray-500">
                                                    {booking.startTime} - {booking.endTime}
                                                </p>
                                            </td>

                                            <td className="p-4 font-semibold">
                                                ₹{booking.totalPrice}
                                            </td>

                                            <td className="p-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusStyle(booking.status)}`}>
                                                    {booking.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>

                            </table>
                        </div>

                    )}

                </div>

            </div>
        </div>
    );
}

export default AdminBookings;
