import ScrollToTop from './components/ScrollToTop';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Studio from './pages/Studio';
import About from './pages/About';
import Contact from './pages/Contact';
import PartyCorner from './pages/PartyCorner';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import AdminDashboard from './pages/AdminDashboard';
import SingleProject from './pages/SingleProject';
import Footer from './components/Footer';
import CategoryView from './pages/CategoryView';


function App() {
    return (
        <>
            <ScrollToTop />
            <Navbar />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/progetti" element={<Projects />} />
                    <Route path="/studio" element={<Studio />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contatti" element={<Contact />} />
                    <Route path="/party" element={<PartyCorner />} />
                    <Route path="/login" element={<Login />} />
                    <Route
                        path="/admin"
                        element={<ProtectedRoute requireAdmin={true}><AdminDashboard /></ProtectedRoute>}
                    />
                    <Route path="/progetti/:id" element={<SingleProject />} />
                    <Route path="/categoria/:slug" element={<CategoryView />} />
                </Routes>
            </main>
            <Footer/>
        </>
    );
}

export default App;
