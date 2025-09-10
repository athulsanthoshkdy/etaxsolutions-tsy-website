import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import './style.css'; // Global CSS

// Existing Website Components
import Header from './components/Header'; // Original Header
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import OurPromise from './components/OurPromise';
import Team from './components/Team';
import Flipper from './components/Flipper';
import Contact from './components/Contact';
import Footer from './components/Footer';

// New Task Manager Components
import { AuthProvider, useAuth } from './task-manager/AuthContext';
import LoginPage from './task-manager/LoginPage';
import AdminDashboard from './task-manager/AdminDashboard';
import EmployeeDashboard from './task-manager/EmployeeDashboard';

// Simplified Header for Task Manager pages
const TaskManagerHeader = ({ currentUser, logout, setCurrentPage }) => {
    // Safely get user display name or fallback
    const userName = currentUser?.displayName || currentUser?.email?.split('@')[0] || 'User';

    return (
        <header className="header bg-white shadow-lg py-4 relative z-10">
            <div className="container flex justify-between items-center">
                <a href="#home" className="logo" onClick={() => setCurrentPage('home')}>
                    <span className="logo-e">e</span><span className="logo-tax-header">tax Solutions</span>
                </a>
                <nav className="flex items-center space-x-4">
                    {currentUser ? (
                        <span className="text-gray-700 font-medium hidden sm:block">
                            Welcome, {userName}
                        </span>
                    ) : (
                        <span className="text-gray-700 font-medium hidden sm:block">Guest</span>
                    )}
                    <button
                        onClick={logout}
                        className="bg-red-500 hover:bg-red-600 text-white font-bold py-2.5 px-6 rounded-full transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-red-300 focus:ring-opacity-75 relative overflow-hidden group"
                    >
                        <span className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                        <span className="relative z-10">Logout</span>
                    </button>
                </nav>
            </div>
        </header>
    );
};


// This component handles the content *between* the header and footer
function AppContent() {
    const { currentUser, userRole, loading, logout } = useAuth();
    const [isNavOpen, setIsNavOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState('home'); // 'home' or 'taskManager'

    // Header scroll effect (for main website only)
    const [isScrolled, setIsScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            if (currentPage === 'home') { // Only apply scroll effect on homepage
                if (window.scrollY > 50) {
                    setIsScrolled(true);
                } else {
                    setIsScrolled(false);
                }
            } else {
                setIsScrolled(false); // No scroll effect on task manager pages
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [currentPage]); // Re-run if currentPage changes

    useEffect(() => {
        // Initialize AOS only once for the whole app
        AOS.init({
            duration: 1000,
            once: true,
            mirror: false,
            disable: 'mobile',
        });

        // Smooth scrolling & page navigation for nav links
        const handleNavLinkClick = (e) => {
            const targetHref = e.currentTarget.getAttribute('href');
            if (targetHref && targetHref.startsWith('#')) {
                e.preventDefault();
                const targetId = targetHref.substring(1);
                if (targetId === 'employee-login') {
                    setCurrentPage('taskManager');
                } else {
                    const targetElement = document.getElementById(targetId);
                    if (targetElement) {
                        targetElement.scrollIntoView({ behavior: 'smooth' });
                    }
                }
                if (isNavOpen) { // Close mobile nav after click
                    setIsNavOpen(false);
                }
            }
        };

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', handleNavLinkClick);
        });

        return () => {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.removeEventListener('click', handleNavLinkClick);
            });
        };
    }, [isNavOpen, setCurrentPage]);


    const toggleNav = () => {
        setIsNavOpen(!isNavOpen);
    };

    // Render the appropriate header
    const renderHeader = () => {
        if (currentPage === 'taskManager') {
            return <TaskManagerHeader currentUser={currentUser} logout={logout} setCurrentPage={setCurrentPage} />;
        } else {
            return (
                <Header
                    isScrolled={isScrolled}
                    isNavOpen={isNavOpen}
                    toggleNav={toggleNav}
                    setCurrentPage={setCurrentPage}
                />
            );
        }
    };

    // Render the main content area based on currentPage and auth state
    const renderMainContent = () => {
        if (currentPage === 'taskManager') {
            if (loading) {
                return (
                    <div className="flex flex-grow items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
                        <p className="text-xl text-primary-color animate-pulse">Loading authentication...</p>
                    </div>
                );
            }

            if (!currentUser) {
                return <LoginPage setCurrentPage={setCurrentPage} />;
            } else if (userRole === 'admin') {
                return <AdminDashboard />;
            } else if (userRole === 'employee') {
                return <EmployeeDashboard />;
            } else {
                return (
                    <div className="flex flex-grow items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-20 text-center">
                        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 border border-blue-100 animate-slide-up">
                            <h3 className="text-2xl font-bold text-red-500 mb-4">Access Denied</h3>
                            <p className="text-gray-700 mb-6">Your account role is not recognized or does not have sufficient permissions. Please contact support.</p>
                            <button
                                onClick={async () => {
                                    await logout();
                                    setCurrentPage('home');
                                }}
                                className="bg-primary-color hover:bg-blue-700 text-white font-bold py-2.5 px-7 rounded-full transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-primary-color focus:ring-opacity-50"
                            >
                                Back to Home / Login
                            </button>
                        </div>
                    </div>
                );
            }
        } else {
            // Default rendering for the main website pages
            return (
                <main>
                    <Hero />
                    <Services />
                    <About />
                    <OurPromise />
                    <Team />
                    <Flipper />
                    <Contact />
                </main>
            );
        }
    };

    return (
        <div className="flex flex-col min-h-screen">
            {renderHeader()}
            {renderMainContent()}
            <Footer />
        </div>
    );
}

// Wrap the AppContent with AuthProvider
function App() {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
}

export default App;
