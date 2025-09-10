import React, { useState, useEffect } from 'react';
import { collection, addDoc, query, onSnapshot, orderBy, deleteDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db, appId } from '../firebase';
import { useAuth } from './AuthContext';
import TaskList from './TaskList';
import TaskDetail from './TaskDetail';

const AdminDashboard = () => {
    const { currentUser, userRole, logout, register } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [assignedTo, setAssignedTo] = useState('');
    const [assignedToName, setAssignedToName] = useState('');
    const [message, setMessage] = useState('');

    const [newEmployeeName, setNewEmployeeName] = useState('');
    const [newEmployeeEmail, setNewEmployeeEmail] = useState('');
    const [newEmployeePassword, setNewEmployeePassword] = useState('');
    const [regMessage, setRegMessage] = useState('');

    const [selectedTaskId, setSelectedTaskId] = useState(null);

    // Fetch all employees (users with 'employee' role)
    useEffect(() => {
        const usersCollectionRef = collection(db, `artifacts/${appId}/public/data/users`);
        const q = query(usersCollectionRef);

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const employeesList = snapshot.docs
                .map(doc => ({ id: doc.id, ...doc.data() }))
                .filter(user => user.role === 'employee');
            setEmployees(employeesList);
            if (employeesList.length > 0 && !assignedTo) {
                setAssignedTo(employeesList[0].id);
                setAssignedToName(employeesList[0].name);
            } else if (employeesList.length === 0) {
                setAssignedTo('');
                setAssignedToName('');
            }
        }, (error) => {
            console.error("Error fetching employees: ", error);
            setMessage("Error loading employees.");
        });

        return unsubscribe;
    }, [appId, assignedTo]);

    // Fetch all tasks
    useEffect(() => {
        const tasksCollectionRef = collection(db, `artifacts/${appId}/public/data/tasks`);
        const q = query(tasksCollectionRef, orderBy('createdAt', 'desc'));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const fetchedTasks = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setTasks(fetchedTasks);
        }, (error) => {
            console.error("Error fetching tasks: ", error);
            setMessage("Error loading tasks.");
        });

        return unsubscribe;
    }, [appId]);

    const handleCreateTask = async (e) => {
        e.preventDefault();
        setMessage('');

        if (!title || !description || !assignedTo) {
            setMessage('Please fill all task fields and select an employee.');
            return;
        }

        try {
            const tasksCollectionRef = collection(db, `artifacts/${appId}/public/data/tasks`);
            await addDoc(tasksCollectionRef, {
                title,
                description,
                assignedTo,
                assignedToName,
                status: 'Open',
                createdAt: serverTimestamp(),
                createdBy: currentUser.uid
            });
            setMessage('Task created successfully!');
            setTitle('');
            setDescription('');
        } catch (error) {
            console.error("Error creating task: ", error);
            setMessage(`Failed to create task: ${error.message}`);
        }
    };

    const handleDeleteTask = async (taskId) => {
        if (window.confirm("Are you sure you want to delete this task?")) {
            try {
                const taskDocRef = doc(db, `artifacts/${appId}/public/data/tasks`, taskId);
                await deleteDoc(taskDocRef);
                setMessage('Task deleted successfully!');
            } catch (error) {
                console.error("Error deleting task: ", error);
                setMessage(`Failed to delete task: ${error.message}`);
            }
        }
    };

    const handleRegisterEmployee = async (e) => {
        e.preventDefault();
        setRegMessage('');

        if (!newEmployeeName || !newEmployeeEmail || !newEmployeePassword) {
            setRegMessage('Please fill all fields for new employee registration.');
            return;
        }

        try {
            const result = await register(newEmployeeEmail, newEmployeePassword, newEmployeeName, 'employee');
            if (result.success) {
                setRegMessage('Employee registered successfully! They can now log in.');
                setNewEmployeeName('');
                setNewEmployeeEmail('');
                setNewEmployeePassword('');
            } else {
                setRegMessage(`Registration failed: ${result.message}`);
            }
        } catch (error) {
            console.error("Error registering employee: ", error);
            setRegMessage(`Failed to register employee: ${error.message}`);
        }
    };

    const handleAdminStatusChange = () => {
        console.log("Admin view: Status changes handled by employees, or via TaskDetail.");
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
                    <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-color to-blue-600 text-center sm:text-left leading-tight">Admin Panel</h2>
                    <button
                        onClick={logout}
                        className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded-full transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-red-300 focus:ring-opacity-75 relative overflow-hidden group"
                    >
                        <span className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                        <span className="relative z-10">Logout</span>
                    </button>
                </div>

                {/* Register New Employee Section */}
                <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-8 border border-blue-100 animate-slide-up delay-100">
                    <h3 className="text-2xl font-bold mb-5 text-dark-bg border-b pb-3 border-gray-100">Register New Employee Account</h3>
                    {regMessage && (
                        <div className={`mb-6 p-4 rounded-xl text-center font-semibold text-lg ${regMessage.includes('failed') ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'} animate-fade-in`}>
                            {regMessage}
                        </div>
                    )}
                    <form onSubmit={handleRegisterEmployee} className="space-y-6">
                        <div>
                            <label className="block text-gray-700 text-base font-semibold mb-2" htmlFor="newEmployeeName">
                                Employee Name
                            </label>
                            <input
                                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-3 focus:ring-primary-color focus:border-primary-color transition-all duration-300 text-lg placeholder-gray-500 shadow-sm"
                                id="newEmployeeName"
                                type="text"
                                placeholder="Employee's Full Name"
                                value={newEmployeeName}
                                onChange={(e) => setNewEmployeeName(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 text-base font-semibold mb-2" htmlFor="newEmployeeEmail">
                                Employee Email
                            </label>
                            <input
                                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-3 focus:ring-primary-color focus:border-primary-color transition-all duration-300 text-lg placeholder-gray-500 shadow-sm"
                                id="newEmployeeEmail"
                                type="email"
                                placeholder="employee@example.com"
                                value={newEmployeeEmail}
                                onChange={(e) => setNewEmployeeEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 text-base font-semibold mb-2" htmlFor="newEmployeePassword">
                                Password (min 6 characters)
                            </label>
                            <input
                                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-3 focus:ring-primary-color focus:border-primary-color transition-all duration-300 text-lg placeholder-gray-500 shadow-sm"
                                id="newEmployeePassword"
                                type="password"
                                placeholder="••••••••"
                                value={newEmployeePassword}
                                onChange={(e) => setNewEmployeePassword(e.target.value)}
                                required
                            />
                        </div>
                        <div className="flex justify-end pt-4">
                            <button
                                className="bg-gradient-to-r from-primary-color to-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-opacity-75 relative overflow-hidden group"
                                type="submit"
                            >
                                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-primary-color opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                                <span className="relative z-10">Register Employee</span>
                            </button>
                        </div>
                    </form>
                </div>


                {/* Create New Task Section */}
                <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-8 border border-blue-100 animate-slide-up delay-200">
                    <h3 className="text-2xl font-bold mb-5 text-dark-bg border-b pb-3 border-gray-100">Create New Task</h3>
                    {message && (
                        <div className={`mb-6 p-4 rounded-xl text-center font-semibold text-lg ${message.includes('failed') ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'} animate-fade-in`}>
                            {message}
                        </div>
                    )}
                    <form onSubmit={handleCreateTask} className="space-y-6">
                        <div>
                            <label className="block text-gray-700 text-base font-semibold mb-2" htmlFor="taskTitle">
                                Task Title
                            </label>
                            <input
                                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-3 focus:ring-primary-color focus:border-primary-color transition-all duration-300 text-lg placeholder-gray-500 shadow-sm"
                                id="taskTitle"
                                type="text"
                                placeholder="Enter task title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 text-base font-semibold mb-2" htmlFor="taskDescription">
                                Description
                            </label>
                            <textarea
                                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:shadow-outline focus:ring-3 focus:ring-primary-color focus:border-primary-color transition-all duration-300 text-lg placeholder-gray-500 shadow-sm"
                                id="taskDescription"
                                placeholder="Detailed description of the task"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows="3"
                                required
                            ></textarea>
                        </div>
                        <div>
                            <label className="block text-gray-700 text-base font-semibold mb-2" htmlFor="assignedTo">
                                Assign To
                            </label>
                            <select
                                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:shadow-outline focus:ring-3 focus:ring-primary-color focus:border-primary-color transition-all duration-300 text-lg placeholder-gray-500 shadow-sm"
                                id="assignedTo"
                                value={assignedTo}
                                onChange={(e) => {
                                    setAssignedTo(e.target.value);
                                    const selectedEmployee = employees.find(emp => emp.id === e.target.value);
                                    setAssignedToName(selectedEmployee ? selectedEmployee.name : '');
                                }}
                                required
                            >
                                {employees.length === 0 && <option value="">No employees found</option>}
                                {employees.map(employee => (
                                    <option key={employee.id} value={employee.id}>
                                        {employee.name} ({employee.email})
                                    </option>
                                ))}
                            </select>
                            {employees.length === 0 && <p className="text-red-500 text-sm italic mt-2">Please register at least one employee using the form above.</p>}
                        </div>
                        <div className="flex justify-end pt-4">
                            <button
                                className="bg-gradient-to-r from-primary-color to-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-opacity-75 relative overflow-hidden group"
                                type="submit"
                                disabled={employees.length === 0}
                            >
                                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-primary-color opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                                <span className="relative z-10">Add Task</span>
                            </button>
                        </div>
                    </form>
                </div>

                {/* Display All Tasks */}
                <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-blue-100 animate-slide-up delay-300">
                    <TaskList
                        tasks={tasks}
                        onStatusChange={handleAdminStatusChange}
                        showAssignedTo={true}
                        showActions={true}
                        onDeleteTask={handleDeleteTask}
                        onTaskSelect={handleTaskSelect}
                    />
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
