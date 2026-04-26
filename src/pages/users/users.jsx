import React from 'react'
import { FaEdit, FaTrash, FaCheckCircle, FaClock } from 'react-icons/fa'

function Users() {
    const users = [
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Editor', status: 'Active' },
        { id: 3, name: 'Mike Ross', email: 'mike@example.com', role: 'User', status: 'Suspended' },
        { id: 4, name: 'Rachel Zane', email: 'rachel@example.com', role: 'User', status: 'Active' },
    ];

    return (
        <div className="users-page animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">User Management</h1>
                <button className="add-btn">+ Add New User</button>
            </div>
            
            <div className="table-container glass-card">
                <table className="users-table">
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td>
                                    <div className="user-cell">
                                        <div className="user-avatar">{user.name.charAt(0)}</div>
                                        <div className="user-details">
                                            <span className="user-name">{user.name}</span>
                                            <span className="user-email">{user.email}</span>
                                        </div>
                                    </div>
                                </td>
                                <td><span className="role-badge">{user.role}</span></td>
                                <td>
                                    <span className={`status-badge ${user.status.toLowerCase()}`}>
                                        {user.status === 'Active' ? <FaCheckCircle /> : <FaClock />}
                                        {user.status}
                                    </span>
                                </td>
                                <td>
                                    <div className="action-buttons">
                                        <button className="icon-btn edit"><FaEdit /></button>
                                        <button className="icon-btn delete"><FaTrash /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Users
