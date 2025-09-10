import React from 'react';

const TaskList = ({ tasks, onStatusChange, showAssignedTo = false, showActions = false, onDeleteTask, onTaskSelect, employees = [] }) => {
    const statusOptions = ['Open', 'Pending', 'Closed'];

    return (
        <div className="mt-4">
            <h3 className="text-2xl font-bold mb-5 text-dark-bg border-b pb-3 border-gray-100">
                {showAssignedTo ? 'All Tasks' : 'My Tasks'}
            </h3>
            {tasks.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-8 bg-blue-50 border border-blue-100 rounded-lg text-center text-gray-600">
                    <svg className="w-16 h-16 text-blue-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
                    <p className="text-lg font-medium">No tasks found.</p>
                    <p className="text-sm">It looks like there are no tasks here yet. Check back later!</p>
                </div>
            ) : (
                <div className="overflow-x-auto rounded-lg border border-gray-200">
                    <table className="min-w-full table-auto">
                        <thead className="bg-gray-100">
                            <tr className="text-gray-700 uppercase text-sm leading-normal">
                                <th className="py-4 px-6 text-left font-semibold">Title</th>
                                <th className="py-4 px-6 text-left font-semibold">Description</th>
                                {showAssignedTo && <th className="py-4 px-6 text-left font-semibold">Assigned To</th>}
                                <th className="py-4 px-6 text-left font-semibold">Status</th>
                                {showActions && <th className="py-4 px-6 text-center font-semibold">Actions</th>}
                            </tr>
                        </thead>
                        <tbody className="text-gray-700 text-base font-light">
                            {tasks.map(task => (
                                <tr
                                    key={task.id}
                                    className="border-b border-gray-200 hover:bg-blue-50 transition duration-150 ease-in-out cursor-pointer group"
                                    onClick={() => onTaskSelect && onTaskSelect(task.id)}
                                >
                                    <td className="py-4 px-6 text-left whitespace-nowrap">
                                        <span className="font-medium text-dark-bg">{task.title}</span>
                                    </td>
                                    <td className="py-4 px-6 text-left">
                                        <span className="text-gray-700 line-clamp-1">{task.description}</span>
                                    </td>
                                    {showAssignedTo && (
                                        <td className="py-4 px-6 text-left">
                                            <span className="font-semibold text-secondary-color">{task.assignedToName}</span>
                                        </td>
                                    )}
                                    <td className="py-4 px-6 text-left">
                                        {onStatusChange ? (
                                            <select
                                                className="block w-full bg-white border border-gray-300 rounded-lg shadow-sm py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-primary-color sm:text-sm transition duration-150 ease-in-out"
                                                value={task.status}
                                                onChange={(e) => { e.stopPropagation(); onStatusChange(task.id, e.target.value); }}
                                            >
                                                {statusOptions.map(status => (
                                                    <option key={status} value={status}>{status}</option>
                                                ))}
                                            </select>
                                        ) : (
                                            <span className={`py-1.5 px-4 rounded-full text-sm font-bold ${
                                                task.status === 'Closed' ? 'bg-green-100 text-green-800' :
                                                task.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-blue-100 text-primary-color'
                                            } transition-colors duration-200`}>
                                                {task.status}
                                            </span>
                                        )}
                                    </td>
                                    {showActions && (
                                        <td className="py-4 px-6 text-center">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); onDeleteTask(task.id); }}
                                                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-5 rounded-full text-sm transition duration-300 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-red-300"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default TaskList;
