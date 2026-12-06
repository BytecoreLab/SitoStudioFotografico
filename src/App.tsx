import { lazy, Suspense } from 'react';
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
import NotFound from './pages/NotFound';

// Specimen tipografico (TASK-003): esiste solo con `npm run dev`.
// Nella build di produzione import.meta.env.DEV vale false: Specimen è null, la route non c'è
// e Vite non crea nemmeno il file della pagina (lo controlla scripts/verifica-specimen.mjs).
const Specimen = import.meta.env.DEV ? lazy(() => import('./dev/Specimen')) : null;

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
                    {Specimen && (
                        <Route path="/__specimen" element={<Suspense fallback={null}><Specimen /></Suspense>} />
                    )}
                    {/* Ogni altro indirizzo: la pagina 404 (TASK-011) */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
            <Footer/>
        </>
    );
}

export default App;
