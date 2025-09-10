import React, { useState } from 'react';
import { useAuth } from './AuthContext';

const LoginPage = ({ setCurrentPage }) => {
    const { login, register } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [isRegistering, setIsRegistering] = useState(false);
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        if (isRegistering) {
            if (!name) {
                setMessage('Please enter your name.');
                return;
            }
            const result = await register(email, password, name, 'employee');
            if (result.success) {
                setMessage('Registration successful! Please log in with your new account.');
                setIsRegistering(false);
                setEmail('');
                setPassword('');
                setName('');
            } else {
                setMessage(`Registration failed: ${result.message}`);
            }
        } else {
            const result = await login(email, password);
            if (!result.success) {
                setMessage(`Login failed: ${result.message}`);
            }
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8 animate-fade-in">
            <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-blue-100 transform transition-all duration-500 hover:scale-[1.01] hover:shadow-3xl animate-slide-up">
                <div className="text-center mb-8">
                    <h2 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-color to-blue-600 mb-3 leading-tight animate-pulse-fade">
                        {isRegistering ? 'Create Your Account' : 'Welcome Back!'}
                    </h2>
                    <p className="text-xl text-secondary-color font-light animate-fade-in-up delay-200">
                        {isRegistering ? 'Join our team and get started.' : 'Sign in to access your secure portal.'}
                    </p>
                </div>

                {message && (
                    <div className={`mb-7 p-4 rounded-xl text-center font-semibold text-lg ${message.includes('failed') ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'} animate-fade-in`}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    {isRegistering && (
                        <div className="animate-fade-in-up">
                            <label className="block text-gray-700 text-base font-semibold mb-2" htmlFor="name">
                                Full Name
                            </label>
                            <input
                                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-primary-color transition-all duration-300 text-lg placeholder-gray-500 shadow-sm"
                                id="name"
                                type="text"
                                placeholder="Your full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                    )}
                    <div className="animate-fade-in-up delay-100">
                        <label className="block text-gray-700 text-base font-semibold mb-2" htmlFor="email">
                            Email Address
                        </label>
                        <input
                            className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-primary-color transition-all duration-300 text-lg placeholder-gray-500 shadow-sm"
                            id="email"
                            type="email"
                            placeholder="your.email@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="animate-fade-in-up delay-200">
                        <label className="block text-gray-700 text-base font-semibold mb-2" htmlFor="password">
                            Password
                        </label>
                        <input
                            className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-primary-color transition-all duration-300 text-lg placeholder-gray-500 shadow-sm"
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        {isRegistering && (
                            <p className="text-gray-500 text-sm italic mt-2">Password must be at least 6 characters.</p>
                        )}
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-5 mt-8 animate-fade-in-up delay-300">
                        <button
                            className="w-full sm:w-auto bg-gradient-to-r from-primary-color to-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-opacity-75 relative overflow-hidden group"
                            type="submit"
                        >
                             <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-primary-color opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                             <span className="relative z-10">{isRegistering ? 'Register Account' : 'Login Securely'}</span>
                        </button>
                        <button
                            className="w-full sm:w-auto text-primary-color text-base font-semibold hover:text-blue-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-primary-color focus:ring-opacity-50 rounded-full py-2 group relative overflow-hidden"
                            type="button"
                            onClick={() => setIsRegistering(!isRegistering)}
                        >
                            <span className="relative z-10">{isRegistering ? 'Already have an account? Login here' : 'New user? Register now'}</span>
                        </button>
                    </div>
                </form>

                <div className="text-center mt-10 pt-8 border-t border-gray-200 animate-fade-in-up delay-400">
                    <button
                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2.5 px-7 rounded-full transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-50"
                        onClick={() => setCurrentPage('home')}
                    >
                        ← Back to Main Website
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
