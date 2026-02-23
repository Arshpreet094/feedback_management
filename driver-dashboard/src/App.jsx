import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import FeedbackForm from './pages/FeedbackForm';
import Timeline from './pages/Timeline';
import DriverDetail from './pages/DriverDetail';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#f4f7f9]">
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/feedback" element={<FeedbackForm />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/driver/:driverId" element={<DriverDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
