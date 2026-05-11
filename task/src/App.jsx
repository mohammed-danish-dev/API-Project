import { useState, useEffect } from 'react';
import { fetchUsers } from './services/api';
import UserCard from './components/UserCard';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        setError('Failed to fetch users. Please try again later.');
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteUser = (userId) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== userId));
  };

  if (loading) {
    return (
      <div className="app-container">
        <div className="loading-container">
          <div className="spinner"></div>
          <p className="loading-text">Loading users...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-container">
        <div className="error-container">
          <p className="error-message">⚠️ {error}</p>
          <button 
            className="retry-btn"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (filteredUsers.length === 0) {
    return (
      <div className="app-container">
        <header className="app-header">
          <h1>Users Directory</h1>
          <p className="subtitle">Find and manage users from our database</p>
        </header>
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <div className="no-users-container">
          <p className="no-users-message">
            {users.length === 0 ? 'No users available' : `No users found for "${searchTerm}"`}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Users Directory</h1>
        <p className="subtitle">Find and manage users from our database</p>
      </header>

      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <div className="stats">
        <p>Showing <strong>{filteredUsers.length}</strong> of <strong>{users.length}</strong> users</p>
      </div>

      <div className="users-grid">
        {filteredUsers.map((user) => (
          <UserCard 
            key={user.id} 
            user={user} 
            onDelete={handleDeleteUser}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
