import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { AuthProvider } from './context/AuthContext';

const root = document.getElementById('root');

if (!root) throw new Error('Root element is missing');

createRoot(root).render(
  <AuthProvider>
    <App />
  </AuthProvider>,
);
