import { Link } from 'react-router-dom';

function Navbar({ onLogout }) {
  return (
    <nav style={{ marginBottom: '2rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
      <Link to="/dashboard" style={{ marginRight: '1rem' }}>Dashboard</Link>
      <Link to="/task/new" style={{ marginRight: '1rem' }}>New Task</Link>
      <button onClick={onLogout}>Logout</button>
    </nav>
  );
}

export default Navbar;