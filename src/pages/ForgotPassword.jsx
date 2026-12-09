
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

function ForgotPassword() {
    const navigate = useNavigate();

    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);

    // Step 1: Send OTP
    const handleSendOTP = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await API.post('/users/forgot-password', {
                email
            });

            alert(response.data.message);
            setStep(2);

        } catch (error) {
            alert(error.response?.data?.message || 'Failed to send OTP');
        } finally {
            setLoading(false);
        }
    };

    // Step 2: Verify OTP
    const handleVerifyOTP = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await API.post('/users/verify-reset-otp', {
                email,
                otp
            });

            alert(response.data.message);
            setStep(3);

        } catch (error) {
            alert(error.response?.data?.message || 'OTP verification failed');
        } finally {
            setLoading(false);
        }
    };

    // Step 3: Reset Password
    const handleResetPassword = async (e) => {
        e.preventDefault();

        if (newPassword.length < 6) {
            alert('Password must contain at least 6 characters');
            return;
        }

        if (newPassword !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }

        try {
            setLoading(true);

            const response = await API.post('/users/reset-password', {
                email,
                otp,
                newPassword
            });

            alert(response.data.message);
            navigate('/login');

        } catch (error) {
            alert(error.response?.data?.message || 'Password reset failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#fcfaf7] flex items-center justify-center px-5 py-12">

            <div className="w-full max-w-md bg-white rounded-3xl shadow-lg border border-[#eee5df] p-8">

                <div className="text-center mb-8">
                    <p className="text-[#a77b69] uppercase tracking-widest text-sm">
                        WedMate Account
                    </p>

                    <h1 className="text-3xl font-semibold text-[#302925] mt-3">
                        {step === 1 && 'Forgot Password?'}
                        {step === 2 && 'Verify OTP'}
                        {step === 3 && 'Reset Password'}
                    </h1>

                    <p className="text-gray-500 mt-3">
                        {step === 1 && 'Enter your registered email to receive an OTP.'}
                        {step === 2 && 'Enter the 6-digit OTP sent to your email.'}
                        {step === 3 && 'Create a new password for your account.'}
                    </p>
                </div>

                {/* Step 1 */}
                {step === 1 && (
                    <form onSubmit={handleSendOTP} className="space-y-5">

                        <div>
                            <label className="block mb-2 text-sm font-medium">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your registered email"
                                required
                                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-[#a77b69]"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#a77b69] text-white py-3 rounded-xl hover:bg-[#8f6555] disabled:opacity-50"
                        >
                            {loading ? 'Sending...' : 'Send OTP'}
                        </button>

                    </form>
                )}

                {/* Step 2 */}
                {step === 2 && (
                    <form onSubmit={handleVerifyOTP} className="space-y-5">

                        <div>
                            <label className="block mb-2 text-sm font-medium">
                                Enter OTP
                            </label>

                            <input
                                type="text"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                placeholder="Enter 6-digit OTP"
                                maxLength={6}
                                required
                                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-[#a77b69] text-center tracking-widest text-xl"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading || otp.length !== 6}
                            className="w-full bg-[#a77b69] text-white py-3 rounded-xl hover:bg-[#8f6555] disabled:opacity-50"
                        >
                            {loading ? 'Verifying...' : 'Verify OTP'}
                        </button>

                        <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="w-full text-[#a77b69] text-sm"
                        >
                            Change Email
                        </button>

                    </form>
                )}

                {/* Step 3 */}
                {step === 3 && (
                    <form onSubmit={handleResetPassword} className="space-y-5">

                        <div>
                            <label className="block mb-2 text-sm font-medium">
                                New Password
                            </label>

                            <input
                                type="password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                placeholder="Enter new password"
                                minLength={6}
                                required
                                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-[#a77b69]"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-medium">
                                Confirm Password
                            </label>

                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Confirm new password"
                                required
                                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-[#a77b69]"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#a77b69] text-white py-3 rounded-xl hover:bg-[#8f6555] disabled:opacity-50"
                        >
                            {loading ? 'Resetting...' : 'Reset Password'}
                        </button>

                    </form>
                )}

                <div className="text-center mt-6">
                    <button
                        onClick={() => navigate('/login')}
                        className="text-sm text-gray-500 hover:text-[#a77b69]"
                    >
                        Back to Login
                    </button>
                </div>

            </div>
        </div>
    );
}

export default ForgotPassword;
