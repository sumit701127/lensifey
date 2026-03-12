import React, { useEffect, useState } from "react";
import { 
  getAllUsers,  // Ensure this uses the correct API method for fetching admins
  deleteUser 
} from "../api/adminApi";
import AdminNavbar from "../components/AdminNavbar";
import AdminSidebar from "../components/AdminSidebar";
import { FiEdit, FiTrash2, FiUser, FiMail, FiShield } from "react-icons/fi";
import "../css/tables.css";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await getAllUsers();  // Fetch the admins
        // Directly set the users if they are all admins from the response
        setUsers(data); 
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleDeleteUser = async (userId) => {
    try {
      if (window.confirm("Are you sure you want to delete this user?")) {
        await deleteUser(userId);
        setUsers(users.filter(user => user._id !== userId)); // Remove deleted user from state
      }
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  const filteredUsers = users.filter(user => 
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="admin-layout">
        <AdminNavbar onSearch={setSearchTerm} />
        <AdminSidebar />
        <main className="admin-content">
          <h1>Admin Management</h1>
          <div className="loading-spinner">Loading...</div>
        </main>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <AdminNavbar onSearch={setSearchTerm} />
      <AdminSidebar />
      <main className="admin-content">
        <h1>Admin Management</h1>

        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Joined</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user._id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          backgroundColor: '#e2e8f0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#4a5568'
                        }}>
                          <FiUser size={18} />
                        </div>
                        <span>{user.name}</span>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FiMail size={16} />
                        {user.email}
                      </div>
                    </td>
                    <td>{formatDate(user.createdAt)}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FiShield size={16} />
                        <span style={{ fontWeight: 'bold' }}>Admin</span>
                      </div>
                    </td>
                    <td className="action-buttons">
                      <button className="btn-edit">
                        <FiEdit /> Edit
                      </button>
                      <button 
                        className="btn-delete"
                        onClick={() => handleDeleteUser(user._id)}
                      >
                        <FiTrash2 /> Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="empty-state">
                    No admin users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Users;
