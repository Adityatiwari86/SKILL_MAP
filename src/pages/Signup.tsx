import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const SignupPage: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const navigate = useNavigate();
    const authContext = useContext(AuthContext);

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert("Passwords don't match!");
            return;
        }
        // Mock signup and auto-login
        authContext?.login({ name, email });
        navigate('/');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 grid-background">
            <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-24px shadow-lg">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900">Create Your SkillMap</h1>
                    <p className="mt-2 text-gray-600">Join and start visualizing your skills.</p>
                </div>
                <form className="space-y-6" onSubmit={handleSignup}>
                    <div>
                        <label htmlFor="name" className="text-sm font-medium text-gray-700">Name</label>
                        <input id="name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-orange-accent focus:border-orange-accent" />
                    </div>
                    <div>
                        <label htmlFor="email" className="text-sm font-medium text-gray-700">Email address</label>
                        <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-orange-accent focus:border-orange-accent" />
                    </div>
                    <div>
                        <label htmlFor="password"className="text-sm font-medium text-gray-700">Password</label>
                        <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-orange-accent focus:border-orange-accent" />
                    </div>
                     <div>
                        <label htmlFor="confirm-password"className="text-sm font-medium text-gray-700">Confirm Password</label>
                        <input id="confirm-password" type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-orange-accent focus:border-orange-accent" />
                    </div>
                    <button type="submit" className="w-full py-3 text-white bg-orange-accent rounded-md font-semibold hover:bg-opacity-90">
                        Create Account
                    </button>
                </form>
                <p className="text-sm text-center text-gray-600">
                    Already have an account?{' '}
                    <Link to="/login" className="font-medium text-orange-accent hover:underline">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default SignupPage;
