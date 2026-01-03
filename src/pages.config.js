import Home from './pages/Home';
import FindCare from './pages/FindCare';
import Emergency from './pages/Emergency';
import Hospitals from './pages/Hospitals';
import About from './pages/About';
import Safety from './pages/Safety';
import Feedback from './pages/Feedback';
import AdminImport from './pages/AdminImport';
import __Layout from './Layout.jsx';


export const PAGES = {
    "Home": Home,
    "FindCare": FindCare,
    "Emergency": Emergency,
    "Hospitals": Hospitals,
    "About": About,
    "Safety": Safety,
    "Feedback": Feedback,
    "AdminImport": AdminImport,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};