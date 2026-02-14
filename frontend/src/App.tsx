import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AvailabilityPage } from './features/availability/pages/AvailabilityPage';
import BookingPage from './pages/BookingPage';
import { NotFoundPage } from './pages/NotFoundPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<AvailabilityPage />} />
          <Route path="/book/:slug" element={<BookingPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
