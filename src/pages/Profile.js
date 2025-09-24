import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, token } = useSelector((s) => s.auth);

  // Redirect to signup if no token
  useEffect(() => {
    if (!token) navigate('/');
  }, [token, navigate]);

  if (!user) return null;

  const handleLogout = () => {
    localStorage.removeItem('auth');
    dispatch(logout());
    navigate('/');
  };

  return (
    <div className="container">
      <h2>Profile</h2>
      <div className="card">
        <p><strong>Name:</strong> {user.fullName}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Member since:</strong> {new Date(user.createdAt).toLocaleString()}</p>
      </div>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
