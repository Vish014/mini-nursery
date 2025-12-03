import { useState, useEffect } from 'react';
import { getUsers } from '../services/UserService';
import type { User } from '../types';

interface PeopleDropdownProps {
  onSelect?: (user: User) => void;
}

const PeopleDropdown = ({ onSelect }: PeopleDropdownProps) => {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      setError('Failed to load users. Please try again.');
      console.error('Error loading users:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const userId = parseInt(e.target.value);
    const user = users.find(u => u.id === userId) || null;
    setSelectedUser(user);
    if (user && onSelect) {
      onSelect(user);
    }
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h6 className="card-title mb-3">Select a person</h6>
        
        {loading && (
          <div className="text-center py-3">
            <div className="spinner-border spinner-border-sm text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-2 mb-0 text-muted">Loading users...</p>
          </div>
        )}

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && (
          <>
            <select
              className="form-select mb-3"
              value={selectedUser?.id || ''}
              onChange={handleSelectChange}
            >
              <option value="">Choose a user...</option>
              {users.map(user => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>

            {selectedUser && (
              <div className="card bg-light">
                <div className="card-body">
                  <h6 className="card-subtitle mb-2">{selectedUser.name}</h6>
                  {selectedUser.email && (
                    <p className="mb-1">
                      <strong>Email:</strong> {selectedUser.email}
                    </p>
                  )}
                  {selectedUser.phone && (
                    <p className="mb-1">
                      <strong>Phone:</strong> {selectedUser.phone}
                    </p>
                  )}
                  {selectedUser.company && (
                    <p className="mb-0">
                      <strong>Company:</strong> {selectedUser.company.name}
                    </p>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default PeopleDropdown;