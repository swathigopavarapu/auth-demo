import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { signupSuccess } from '../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = useSelector((s) => s.auth.token);

  // If already logged in, redirect to profile
  useEffect(() => {
    if (token) navigate('/profile');
  }, [token, navigate]);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
  });
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    const err = {};
    if (!form.fullName.trim()) err.fullName = 'Full name is required';
    if (!form.email.trim()) err.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Enter a valid email';
    if (!form.password) err.password = 'Password is required';
    else if (form.password.length < 6) err.password = 'Password must be at least 6 characters';
    if (!form.phone.trim()) err.phone = 'Phone is required';
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const accessToken = Math.random().toString(36).slice(2); // simple token
    const user = {
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      createdAt: new Date().toISOString(),
    };

    // Save to localStorage
    localStorage.setItem('auth', JSON.stringify({ user, token: accessToken }));

    // Save to Redux
    dispatch(signupSuccess({ user, token: accessToken }));

    // Success message and redirect
    setSuccessMsg('Signup successful! Redirecting to profile...');
    setTimeout(() => navigate('/profile'), 700);
  };

  return (
    <div className="container">
      <h2>Signup</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label>Full name</label>
        <input name="fullName" value={form.fullName} onChange={handleChange} />
        {errors.fullName && <div className="error">{errors.fullName}</div>}

        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />
        {errors.email && <div className="error">{errors.email}</div>}

        <label>Password</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} />
        {errors.password && <div className="error">{errors.password}</div>}

        <label>Phone</label>
        <input name="phone" value={form.phone} onChange={handleChange} />
        {errors.phone && <div className="error">{errors.phone}</div>}

        <button type="submit">Sign up</button>

        {successMsg && <div className="success">{successMsg}</div>}
      </form>
    </div>
  );
}
