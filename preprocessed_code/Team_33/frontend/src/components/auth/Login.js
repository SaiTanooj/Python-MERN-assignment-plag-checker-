import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Auth.css';
const Login = () => {
const [formData, setFormData] = useState({
email: '',
password: '',
});
const { login, loading, error, clearError } = useAuth();
const navigate = useNavigate();
const handleChange = (e) => {
setFormData({
...formData,
[e.target.name]: e.target.value,
});
if (error) clearError();
};
const handleSubmit = async (e) => {
e.preventDefault();
const result = await login(formData);
if (result.success) {
navigate('/dashboard');
}
};
return (
<div className="auth-container">
<div className="auth-form">
<h2>VidyaVichara - Login</h2>
{error && <div className="error-message">{error}</div>}
<form onSubmit={handleSubmit}>
<div className="form-group">
<label htmlFor="email">Email:</label>
<input
type="email"
id="email"
name="email"
value={formData.email}
onChange={handleChange}
required
/>
</div>
<div className="form-group">
<label htmlFor="password">Password:</label>
<input
type="password"
id="password"
name="password"
value={formData.password}
onChange={handleChange}
required
/>
</div>
<button type="submit" disabled={loading} className="auth-button">
{loading ? 'Logging in...' : 'Login'}
</button>
</form>
<p className="auth-link">
Don't have an account? <Link to="/register">Register here</Link>
</p>
</div>
</div>
);
};
export default Login;