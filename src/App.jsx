import { Routes, Route } from "react-router";
import Entete from "./components/Entete";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Accueil from "./pages/Accueil";
import Modules from "./pages/Modules";
import EmploiDuTemps from "./pages/EmploiDuTemps";
import Activites from "./pages/Activites";
import Clubs from "./pages/Clubs";
import Contact from "./pages/Contact";
import PageIntrouvable from "./pages/PageIntrouvable";
function App() {
 return (
 <>
 <Entete />
 <Navbar />
 <main>
 <Routes>
 <Route path="/" element={<Accueil />} />
 <Route path="/modules" element={<Modules />} />
 <Route path="/emploi" element={<EmploiDuTemps />} />
 <Route path="/activites" element={<Activites />} />
 <Route path="/clubs" element={<Clubs />} />
 <Route path="/contact" element={<Contact />} />
 <Route path="*" element={<PageIntrouvable />} />
 </Routes>
 </main>
 <Footer />
 </>
 );
}
export default App;