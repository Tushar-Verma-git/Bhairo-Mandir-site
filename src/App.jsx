import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import GodDetail from './pages/GodDetail';
import Members from './pages/Members';
import { DataProvider } from './context/DataContext';

function App() {
  return (
    <DataProvider>
      <Router>
        <div className="app-container">
          {/* We will render Navbar conditionally later if we want it hidden on Admin routes, but for now we'll put it in the individual pages or use a layout component if needed. For simplicity, we can include it here and hide via CSS or conditional logic if route matches admin. */}
          <Navbar />

          <main style={{ minHeight: '80vh' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/god/:id" element={<GodDetail />} />
              <Route path="/members" element={<Members />} />
              <Route path="/admin" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </DataProvider>
  );
}

export default App;
