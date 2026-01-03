import About from './pages/About';
import AdminImport from './pages/AdminImport';
import Emergency from './pages/Emergency';
import Feedback from './pages/Feedback';
import FindCare from './pages/FindCare';
import Home from './pages/Home';
import Hospitals from './pages/Hospitals';
import Safety from './pages/Safety';
import __Layout from './Layout.jsx';


export const PAGES = {
    "About": About,
    "AdminImport": AdminImport,
    "Emergency": Emergency,
    "Feedback": Feedback,
    "FindCare": FindCare,
    "Home": Home,
    "Hospitals": Hospitals,
    "Safety": Safety,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};