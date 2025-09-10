import React, { useState, useEffect } from 'react';
import { doc, getDoc, collection, query, orderBy, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, appId } from '../firebase';
import { useAuth } from './AuthContext';

const TaskDetail = ({ taskId, onBack }) => {
    const { currentUser, userRole, loading } = useAuth();
    const [task, setTask] = useState(null);
    const [comments, setComments] = useState([]);
    const [newCommentText, setNewCommentText] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (!taskId) return;

        // Fetch task details
        const taskDocRef = doc(db, `artifacts/${appId}/public/data/tasks`, taskId);
        const unsubscribeTask = onSnapshot(taskDocRef, (docSnap) => {
            if (docSnap.exists()) {
                setTask({ id: docSnap.id, ...docSnap.data() });
            } else {
                console.log("No such task!");
                setTask(null);
                setMessage("Task not found.");
            }
        }, (error) => {
            console.error("Error fetching task details: ", error);
            setMessage("Error loading task details.");
        });

        // Fetch comments for the task
        const commentsCollectionRef = collection(db, `artifacts/${appId}/public/data/tasks/${taskId}/comments`);
        const qComments = query(commentsCollectionRef, orderBy('createdAt', 'asc'));

        const unsubscribeComments = onSnapshot(qComments, (snapshot) => {
            const fetchedComments = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setComments(fetchedComments);
        }, (error) => {
            console.error("Error fetching comments: ", error);
            setMessage("Error loading comments.");
        });

        return () => {
            unsubscribeTask();
            unsubscribeComments();
        };
    }, [taskId, appId]);

    const handleAddComment = async (e) => {
        e.preventDefault();
        setMessage('');

        if (!newCommentText.trim()) {
            setMessage('Comment cannot be empty.');
            return;
        }
        if (!currentUser) {
            setMessage('You must be logged in to add comments.');
            return;
        }

        try {
            const commentsCollectionRef = collection(db, `artifacts/${appId}/public/data/tasks/${taskId}/comments`);
            await addDoc(commentsCollectionRef, {
                text: newCommentText,
                createdAt: serverTimestamp(),
                userId: currentUser.uid,
                userName: currentUser.displayName || (currentUser.email ? currentUser.email.split('@')[0] : 'Unknown User'),
            });
            setNewCommentText('');
            setMessage('Comment added!');
        } catch (error) {
            console.error("Error adding comment: ", error);
            setMessage(`Failed to add comment: ${error.message}`);
        }
    };

    if (loading || !task) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
                <p className="text-xl text-primary-color">Loading task details...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 animate-fade-in">
            <div className="container mx-auto px-4">
                <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4 animate-fade-in-up">
                    <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-color to-blue-600 text-center sm:text-left leading-tight">Task Details</h2>
                    <button
                        onClick={onBack}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2.5 px-7 rounded-full transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-50"
                    >
                        ← Back to Tasks
                    </button>
                </div>

                {message && (
                    <div className={`mb-7 p-4 rounded-xl text-center font-semibold text-lg ${message.includes('failed') || message.includes('empty') ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'} animate-fade-in`}>
                        {message}
                    </div>
                )}

                {/* Task Details Card */}
                <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-8 border border-blue-100 animate-slide-up delay-100">
                    <h3 className="text-3xl font-bold mb-3 text-dark-bg">{task.title}</h3>
                    <p className="text-gray-700 text-lg mb-6 leading-relaxed">{task.description}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 text-base text-gray-700 border-t border-b border-gray-200 py-5 mb-8">
                        <p><strong>Assigned To:</strong> <span className="font-semibold text-primary-color">{task.assignedToName}</span></p>
                        <p><strong>Status:</strong> <span className={`py-1.5 px-4 rounded-full text-sm font-bold ${
                            task.status === 'Closed' ? 'bg-green-100 text-green-800' :
                            task.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-primary-color'
                        } transition-colors duration-200`}>{task.status}</span></p>
                        <p><strong>Created By:</strong> <span className="font-semibold">{task.createdBy}</span></p>
                        <p><strong>Created At:</strong> <span className="font-semibold">{task.createdAt?.toDate().toLocaleString()}</span></p>
                    </div>
                </div>

                {/* Comments Section */}
                <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-blue-100 animate-slide-up delay-200">
                    <h3 className="text-2xl font-bold mb-5 text-dark-bg border-b pb-3 border-gray-100">Comments ({comments.length})</h3>
                    <div className="space-y-5 max-h-80 overflow-y-auto pr-2 pb-2 custom-scrollbar"> {/* Custom scrollbar class */}
                        {comments.length === 0 ? (
                            <div className="flex flex-col items-center justify-center p-6 bg-gray-50 border border-gray-100 rounded-lg text-center text-gray-600">
                                <svg className="w-12 h-12 text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.001 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
                                <p className="text-lg font-medium">No comments yet.</p>
                                <p className="text-sm">Be the first to add a comment to this task!</p>
                            </div>
                        ) : (
                            comments.map(comment => (
                                <div key={comment.id} className="border-b border-gray-100 pb-4 last:border-b-0 animate-fade-in-up">
                                    <p className="font-semibold text-primary-color mb-1 flex items-center">
                                        {comment.userName}
                                        <span className="text-gray-500 text-xs font-normal ml-2">
                                            {comment.createdAt?.toDate().toLocaleString()}
                                        </span>
                                    </p>
                                    <p className="text-gray-700 text-base leading-snug">{comment.text}</p>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Add Comment Form */}
                    <form onSubmit={handleAddComment} className="mt-8 pt-6 border-t border-gray-200">
                        <div className="mb-5">
                            <label className="block text-gray-700 text-base font-semibold mb-2" htmlFor="newComment">
                                Add a Comment
                            </label>
                            <textarea
                                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:shadow-outline focus:ring-3 focus:ring-primary-color focus:border-primary-color transition-all duration-300 text-lg placeholder-gray-500 shadow-sm"
                                id="newComment"
                                placeholder="Type your comment here..."
                                value={newCommentText}
                                onChange={(e) => setNewCommentText(e.target.value)}
                                rows="3"
                                required
                            ></textarea>
                        </div>
                        <div className="flex justify-end">
                            <button
                                type="submit"
                                className="bg-gradient-to-r from-primary-color to-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-opacity-75 relative overflow-hidden group"
                            >
                                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-primary-color opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                                <span className="relative z-10">Post Comment</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default TaskDetail;
