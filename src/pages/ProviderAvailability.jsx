
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
    FaArrowLeft,
    FaPlus,
    FaTrash,
    FaEdit,
    FaCalendarAlt,
    FaClock,
    FaTimes,
    FaSave
} from 'react-icons/fa';

import API from '../services/api';

function ProviderAvailability() {
    const navigate = useNavigate();

    const [services, setServices] = useState([]);
    const [availability, setAvailability] = useState([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        serviceId: '',
        date: '',
        timeSlots: [
            { startTime: '09:00', endTime: '12:00' }
        ]
    });

    // Get today's date in YYYY-MM-DD format
    const today = new Date();
    const todayString = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, '0'),
        String(today.getDate()).padStart(2, '0')
    ].join('-');

    // Fetch provider services and availability
    const fetchData = async () => {
        try {
            setLoading(true);
            setError('');

            const [serviceResponse, availabilityResponse] =
                await Promise.all([
                    API.get('/services/my-services'),
                    API.get('/availability/my-availability')
                ]);

            setServices(serviceResponse.data.services || []);
            setAvailability(
                availabilityResponse.data.availability || []
            );

        } catch (error) {
            console.error(error);

            setError(
                error.response?.data?.message ||
                'Unable to load availability details.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Handle service and date fields
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // Handle time slot changes
    const handleSlotChange = (index, field, value) => {
        setFormData((previous) => ({
            ...previous,
            timeSlots: previous.timeSlots.map((slot, i) =>
                i === index
                    ? { ...slot, [field]: value }
                    : slot
            )
        }));
    };

    // Add another time slot
    const addTimeSlot = () => {
        setFormData((previous) => ({
            ...previous,
            timeSlots: [
                ...previous.timeSlots,
                { startTime: '', endTime: '' }
            ]
        }));
    };

    // Remove a time slot
    const removeTimeSlot = (index) => {
        setFormData((previous) => ({
            ...previous,
            timeSlots: previous.timeSlots.filter(
                (_, i) => i !== index
            )
        }));
    };

    // Reset form
    const resetForm = () => {
        setEditingId(null);

        setFormData({
            serviceId: '',
            date: '',
            timeSlots: [
                { startTime: '09:00', endTime: '12:00' }
            ]
        });

        setError('');
        setSuccess('');
    };

    // Add or update availability
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setSuccess('');

        if (!editingId && !formData.serviceId) {
            setError('Please select a service.');
            return;
        }

        if (!formData.date) {
            setError('Please select a date.');
            return;
        }

        if (formData.timeSlots.length === 0) {
            setError('Please add at least one time slot.');
            return;
        }

        for (const slot of formData.timeSlots) {
            if (!slot.startTime || !slot.endTime) {
                setError('Please fill in all time slots.');
                return;
            }

            if (slot.startTime >= slot.endTime) {
                setError('End time must be later than start time.');
                return;
            }
        }

        // Check overlapping time slots
        const sortedSlots = [...formData.timeSlots].sort(
            (a, b) => a.startTime.localeCompare(b.startTime)
        );

        for (let i = 1; i < sortedSlots.length; i++) {
            if (
                sortedSlots[i].startTime <
                sortedSlots[i - 1].endTime
            ) {
                setError('Time slots must not overlap.');
                return;
            }
        }

        try {
            setSaving(true);

            const payload = {
                date: formData.date,
                timeSlots: formData.timeSlots.map((slot) => ({
                    startTime: slot.startTime,
                    endTime: slot.endTime
                }))
            };

            let response;

            if (editingId) {
                response = await API.put(
                    `/availability/update/${editingId}`,
                    payload
                );
            } else {
                response = await API.post(
                    '/availability/add',
                    {
                        ...payload,
                        serviceId: formData.serviceId
                    }
                );
            }

            setSuccess(
                response.data.message ||
                'Availability saved successfully.'
            );

            resetForm();
            await fetchData();

        } catch (error) {
            console.error(error);

            setError(
                error.response?.data?.message ||
                'Failed to save availability.'
            );
        } finally {
            setSaving(false);
        }
    };

    // Edit existing availability
    const handleEdit = (item) => {
        const dateValue = new Date(item.date);
        const formattedDate = [
            dateValue.getFullYear(),
            String(dateValue.getMonth() + 1).padStart(2, '0'),
            String(dateValue.getDate()).padStart(2, '0')
        ].join('-');

        setEditingId(item._id);

        setFormData({
            serviceId: item.serviceId?._id || '',
            date: formattedDate,
            timeSlots: item.timeSlots.map((slot) => ({
                startTime: slot.startTime,
                endTime: slot.endTime,
                isBooked: slot.isBooked
            }))
        });

        setError('');
        setSuccess('');

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // Delete availability
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this availability?'
        );

        if (!confirmDelete) return;

        try {
            setError('');
            setSuccess('');

            const response = await API.delete(
                `/availability/delete/${id}`
            );

            setSuccess(
                response.data.message ||
                'Availability deleted successfully.'
            );

            await fetchData();

        } catch (error) {
            console.error(error);

            setError(
                error.response?.data?.message ||
                'Failed to delete availability.'
            );
        }
    };

    // Format date for display
    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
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
                        Manage Availability
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Manage your available dates and booking time slots.
                    </p>
                </div>

            </div>

            {/* Messages */}
            {error && (
                <div className="max-w-4xl mx-auto bg-red-50 text-red-600 p-4 rounded-lg mb-5">
                    {error}
                </div>
            )}

            {success && (
                <div className="max-w-4xl mx-auto bg-green-50 text-green-700 p-4 rounded-lg mb-5">
                    {success}
                </div>
            )}

            {/* Availability Form */}
            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-[#eee7e1] p-6 md:p-8 mb-10">

                <div className="flex items-center gap-3 mb-6">
                    <div className="bg-[#f5ebe6] text-[#a77b69] p-3 rounded-full">
                        <FaCalendarAlt />
                    </div>

                    <div>
                        <h2 className="text-2xl text-[#302925]">
                            {editingId ? 'Edit Availability' : 'Add Availability'}
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Select a service, date and available time slots.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Service */}
                    <div>
                        <label className="block text-sm font-medium text-[#302925] mb-2">
                            Select Service *
                        </label>

                        <select
                            name="serviceId"
                            value={formData.serviceId}
                            onChange={handleChange}
                            required
                            disabled={!!editingId}
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 bg-white outline-none focus:border-[#a77b69] disabled:bg-gray-100"
                        >
                            <option value="">Choose your service</option>

                            {services.map((service) => (
                                <option
                                    key={service._id}
                                    value={service._id}
                                >
                                    {service.serviceName}
                                </option>
                            ))}
                        </select>

                        {editingId && (
                            <p className="text-xs text-gray-400 mt-2">
                                The service cannot be changed while editing availability.
                            </p>
                        )}

                        {!loading && services.length === 0 && (
                            <p className="text-sm text-red-500 mt-2">
                                Add a service before creating availability.
                            </p>
                        )}
                    </div>

                    {/* Date */}
                    <div>
                        <label className="block text-sm font-medium text-[#302925] mb-2">
                            Available Date *
                        </label>

                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            min={todayString}
                            required
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#a77b69]"
                        />
                    </div>

                    {/* Time Slots */}
                    <div>
                        <div className="flex justify-between items-center mb-3">
                            <label className="text-sm font-medium text-[#302925]">
                                Available Time Slots *
                            </label>

                            <button
                                type="button"
                                onClick={addTimeSlot}
                                className="flex items-center gap-2 text-sm text-[#a77b69] font-semibold"
                            >
                                <FaPlus />
                                Add Slot
                            </button>
                        </div>

                        <div className="space-y-3">

                            {formData.timeSlots.map((slot, index) => (
                                <div
                                    key={index}
                                    className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-3 items-end bg-[#fcfaf7] border border-[#eee7e1] p-4 rounded-xl"
                                >

                                    <div>
                                        <label className="block text-xs text-gray-500 mb-2">
                                            Start Time
                                        </label>

                                        <input
                                            type="time"
                                            value={slot.startTime}
                                            disabled={slot.isBooked}
                                            onChange={(e) =>
                                                handleSlotChange(
                                                    index,
                                                    'startTime',
                                                    e.target.value
                                                )
                                            }
                                            required
                                            className="w-full border border-gray-200 bg-white rounded-lg px-3 py-3 outline-none focus:border-[#a77b69] disabled:bg-gray-100"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs text-gray-500 mb-2">
                                            End Time
                                        </label>

                                        <input
                                            type="time"
                                            value={slot.endTime}
                                            disabled={slot.isBooked}
                                            onChange={(e) =>
                                                handleSlotChange(
                                                    index,
                                                    'endTime',
                                                    e.target.value
                                                )
                                            }
                                            required
                                            className="w-full border border-gray-200 bg-white rounded-lg px-3 py-3 outline-none focus:border-[#a77b69] disabled:bg-gray-100"
                                        />
                                    </div>

                                    <div className="flex items-center gap-2">
                                        {slot.isBooked && (
                                            <span className="text-xs text-orange-600">
                                                Booked
                                            </span>
                                        )}

                                        {!slot.isBooked && (
                                            <button
                                                type="button"
                                                onClick={() => removeTimeSlot(index)}
                                                disabled={formData.timeSlots.length === 1}
                                                className="p-3 text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-30"
                                                title="Remove slot"
                                            >
                                                <FaTimes />
                                            </button>
                                        )}
                                    </div>

                                </div>
                            ))}

                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3">

                        <button
                            type="submit"
                            disabled={
                                saving ||
                                loading ||
                                (!editingId && services.length === 0)
                            }
                            className="flex-1 flex items-center justify-center gap-2 bg-[#a77b69] text-white py-3 rounded-lg font-semibold hover:bg-[#916653] transition disabled:opacity-50"
                        >
                            {editingId ? <FaSave /> : <FaPlus />}

                            {saving
                                ? 'Saving...'
                                : editingId
                                    ? 'Update Availability'
                                    : 'Add Availability'}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                onClick={resetForm}
                                className="px-6 py-3 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                        )}

                    </div>

                </form>
            </div>

            {/* Existing Availability */}
            <div className="max-w-6xl mx-auto">

                <div className="flex items-center justify-between mb-5">
                    <h2 className="text-2xl text-[#302925]">
                        My Available Dates
                    </h2>

                    <span className="bg-[#f5ebe6] text-[#a77b69] px-4 py-2 rounded-full text-sm">
                        {availability.length} Dates
                    </span>
                </div>

                {loading && (
                    <p className="text-center text-gray-500 py-10">
                        Loading availability...
                    </p>
                )}

                {!loading && availability.length === 0 && (
                    <div className="bg-white border border-[#eee7e1] rounded-xl text-center py-14 px-5">
                        <FaCalendarAlt className="text-5xl text-gray-300 mx-auto mb-4" />

                        <h3 className="text-xl text-[#302925]">
                            No Availability Added
                        </h3>

                        <p className="text-gray-500 mt-2">
                            Add your first available date using the form above.
                        </p>
                    </div>
                )}

                {!loading && availability.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                        {availability.map((item) => (
                            <div
                                key={item._id}
                                className="bg-white border border-[#eee7e1] rounded-xl p-5 shadow-sm"
                            >

                                <div className="flex justify-between items-start gap-3">

                                    <div>
                                        <p className="text-xs text-[#a77b69] font-semibold uppercase">
                                            {item.serviceId?.serviceName || 'Service'}
                                        </p>

                                        <h3 className="text-xl text-[#302925] mt-2">
                                            {formatDate(item.date)}
                                        </h3>
                                    </div>

                                    <FaCalendarAlt className="text-2xl text-[#a77b69]" />

                                </div>

                                <div className="mt-5 space-y-3">

                                    {item.timeSlots.map((slot, index) => (
                                        <div
                                            key={index}
                                            className="flex justify-between items-center bg-[#fcfaf7] rounded-lg p-3"
                                        >

                                            <div className="flex items-center gap-2 text-sm text-gray-700">
                                                <FaClock className="text-[#a77b69]" />

                                                {slot.startTime} – {slot.endTime}
                                            </div>

                                            <span
                                                className={`text-xs px-3 py-1 rounded-full ${
                                                    slot.isBooked
                                                        ? 'bg-orange-100 text-orange-700'
                                                        : 'bg-green-100 text-green-700'
                                                }`}
                                            >
                                                {slot.isBooked ? 'Booked' : 'Available'}
                                            </span>

                                        </div>
                                    ))}

                                </div>

                                <div className="flex gap-3 mt-5 pt-4 border-t border-gray-100">

                                    <button
                                        onClick={() => handleEdit(item)}
                                        className="flex-1 flex items-center justify-center gap-2 border border-[#a77b69] text-[#a77b69] py-2 rounded-lg hover:bg-[#f5ebe6]"
                                    >
                                        <FaEdit />
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(item._id)}
                                        className="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-600 py-2 rounded-lg hover:bg-red-100"
                                    >
                                        <FaTrash />
                                        Delete
                                    </button>

                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </div>

        </div>
    );
}

export default ProviderAvailability;
