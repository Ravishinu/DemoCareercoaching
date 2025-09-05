import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Exams from './pages/Exams';
import CareerQuiz from './pages/CareerQuiz';
import Calendar from './pages/Calendar';
import Resources from './pages/Resources';
import Contact from './pages/Contact';
import WhatsAppButton from './components/WhatsAppButton';
import AIChatbot from './components/AIChatbot';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/exams" element={<Exams />} />
            <Route path="/career-quiz" element={<CareerQuiz />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        <AIChatbot />
      </div>
    </Router>
  );
}

export default App;
