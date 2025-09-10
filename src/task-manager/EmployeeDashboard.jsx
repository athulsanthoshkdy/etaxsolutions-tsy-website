import React, { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot, orderBy, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db, appId } from '../firebase';
import { useAuth } from './AuthContext';
import TaskList from './TaskList';
import TaskDetail from './TaskDetail';

const EmployeeDashboard = () => {
    const { currentUser, userRole, logout } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [message, setMessage] = useState('');

    const [selectedTaskId, setSelectedTaskId] = useState(null);

    // Fetch tasks assigned to the current employee
    useEffect(() => {
        if (!currentUser) return;

        const tasksCollectionRef = collection(db, `artifacts/${appId}/public/data/tasks`);
        const q = query(tasksCollectionRef, where('assignedTo', '==', currentUser.uid), orderBy('createdAt', 'desc'));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const fetchedTasks = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setTasks(fetchedTasks);
        }, (error) => {
            console.error("Error fetching employee tasks: ", error);
            setMessage("Error loading your tasks.");
        });

        return unsubscribe;
    }, [currentUser, appId]);

    const handleStatusChange = async (taskId, newStatus) => {
        try {
            const taskDocRef = doc(db, `artifacts/${appId}/public/data/tasks`, taskId);
            await updateDoc(taskDocRef, {
                status: newStatus,
                updatedAt: serverTimestamp()
            });
            setMessage('Task status updated successfully!');
        } catch (error) {
            console.error("Error updating task status: ", error);
            setMessage(`Failed to update status: ${error.message}`);
        }
    };

    const handleTaskSelect = (taskId) => {
        setSelectedTaskId(taskId);
    };

    const handleBackToTaskList = () => {
        setSelectedTaskId(null);
        setMessage('');
    };

    if (selectedTaskId) {
        return <TaskDetail taskId={selectedTaskId} onBack={handleBackToTaskList} />;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 animate-fade-in">
            <div className="container mx-auto px-4">
                <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4 animate-fade-in-up">
                    <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-color to-blue-600 text-center sm:text-left leading-tight">
                        My Tasks
                        {currentUser && currentUser.displayName && (
                            <span className="block text-xl text-secondary-color font-medium mt-1">
                                ({currentUser.displayName})
                            </span>
                        )}
                    </h2>
                    <button
                        onClick={logout}
                        className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded-full transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-red-300 focus:ring-opacity-75 relative overflow-hidden group"
                    >
                        <span className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                        <span className="relative z-10">Logout</span>
                    </button>
                </div>
                {message && (
                    <div className={`mb-6 p-4 rounded-xl text-center font-semibold text-lg ${message.includes('failed') ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'} animate-fade-in`}>
                        {message}
                    </div>
                )}
                <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-blue-100 animate-slide-up delay-100">
                    <TaskList
                        tasks={tasks}
                        onStatusChange={handleStatusChange}
                        showAssignedTo={false}
                        showActions={false}
                        onTaskSelect={handleTaskSelect}
                    />
                </div>
            </div>
        </div>
    );
};

export default EmployeeDashboard;
