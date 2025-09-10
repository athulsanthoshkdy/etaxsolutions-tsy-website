import React, { createContext, useContext, useState, useEffect, useRef } from 'react'; // useRef is no longer strictly needed for this logic but kept for future use if desired
import { signInWithEmailAndPassword, signOut, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc, setDoc, collection, getDocs } from 'firebase/firestore'; // getDocs is no longer used here but kept for completeness of imports
import { auth, db, appId } from '../firebase'; // Import auth and db from firebase.js

// Create Auth Context
const AuthContext = createContext();

// Custom hook to use the Auth Context
export const useAuth = () => {
    return useContext(AuthContext);
};

// Auth Provider Component
export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [userRole, setUserRole] = useState(null);
    const [loading, setLoading] = useState(true);

    // Removed initializeAdminIfNoUsers function and its invocation from here

    useEffect(() => {
        // Firebase Auth state observer
        const unsubscribe = auth.onAuthStateChanged(async (user) => {
            if (user) {
                setCurrentUser(user);
                // Fetch user role from Firestore
                const userDocRef = doc(db, `artifacts/${appId}/public/data/users`, user.uid);
                try {
                    const userDocSnap = await getDoc(userDocRef);
                    if (userDocSnap.exists()) {
                        setUserRole(userDocSnap.data().role);
                    } else {
                        // If user document doesn't exist, it means a new user just signed up (e.g., via LoginPage registration)
                        // and their role hasn't been explicitly set by an admin yet, or is not in Firestore.
                        // Default them to 'employee' if their document is missing after auth.
                        console.warn("User document not found for:", user.uid, ". Assigning default 'employee' role.");
                        const defaultName = user.email ? user.email.split('@')[0] : `User-${user.uid.substring(0, 8)}`;
                        await setDoc(userDocRef, {
                            email: user.email || null,
                            name: defaultName,
                            role: 'employee', // Default role for any user who authenticates but lacks a Firestore role entry
                            createdAt: new Date()
                        });
                        setUserRole('employee');
                    }
                } catch (error) {
                    console.error("Error fetching user role or creating default role for new user:", error);
                    setUserRole(null); // Clear role on error
                }
            } else {
                setCurrentUser(null);
                setUserRole(null);
            }
            setLoading(false); // Authentication state has been determined
        });

        // Cleanup subscription on component unmount
        return unsubscribe;
    }, []); // Empty dependency array means this runs once on mount

    // Login function
    const login = async (email, password) => {
        try {
            await signInWithEmailAndPassword(auth, email, password);
            // Role will be set by the onAuthStateChanged listener
            return { success: true };
        } catch (error) {
            console.error("Login error:", error.message);
            return { success: false, message: error.message };
        }
    };

    // Register function (used by AdminDashboard for employee creation, or by LoginPage for self-registration)
    const register = async (email, password, name, role) => {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            // Create a user document in Firestore with their role
            const userDocRef = doc(db, `artifacts/${appId}/public/data/users`, user.uid);
            await setDoc(userDocRef, {
                email: email,
                name: name,
                role: role,
                createdAt: new Date()
            });
            return { success: true };
        } catch (error) {
            console.error("Registration error:", error.message);
            return { success: false, message: error.message };
        }
    };

    // Logout function
    const logout = async () => {
        try {
            await signOut(auth);
            return { success: true };
        } catch (error) {
            console.error("Logout error:", error.message);
            return { success: false, message: error.message };
        }
    };

    const value = {
        currentUser,
        userRole,
        loading,
        login,
        register,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children} {/* Only render children once auth state is loaded */}
        </AuthContext.Provider>
    );
};
