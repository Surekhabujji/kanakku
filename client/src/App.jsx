import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Helpers from './pages/Helpers.jsx';

function App() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const name = localStorage.getItem('name');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('name');
    navigate('/login');
  };

  return (
    <div>
      <header className="header">
        <h1>Kanakku</h1>
        {token ? (
          <div>
            <span>Hello, {name}</span>
            <button onClick={logout}>Logout</button>
          </div>
        ) : (
          <div>
            <Link to="/login">Login</Link> <Link to="/register">Register</Link>
          </div>
        )}
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={token ? <Helpers /> : <Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;