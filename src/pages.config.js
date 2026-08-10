/**
 * pages.config.js - Page routing configuration
 * 
 * This file is AUTO-GENERATED. Do not add imports or modify PAGES manually.
 * Pages are auto-registered when you create files in the ./pages/ folder.
 * 
 * THE ONLY EDITABLE VALUE: mainPage
 * This controls which page is the landing page (shown when users visit the app).
 * 
 * Example file structure:
 * 
 *   import HomePage from './pages/HomePage';
 *   import Dashboard from './pages/Dashboard';
 *   import Settings from './pages/Settings';
 *   
 *   export const PAGES = {
 *       "HomePage": HomePage,
 *       "Dashboard": Dashboard,
 *       "Settings": Settings,
 *   }
 *   
 *   export const pagesConfig = {
 *       mainPage: "HomePage",
 *       Pages: PAGES,
 *   };
 * 
 * Example with Layout (wraps all pages):
 *
 *   import Home from './pages/Home';
 *   import Settings from './pages/Settings';
 *   import __Layout from './Layout.jsx';
 *
 *   export const PAGES = {
 *       "Home": Home,
 *       "Settings": Settings,
 *   }
 *
 *   export const pagesConfig = {
 *       mainPage: "Home",
 *       Pages: PAGES,
 *       Layout: __Layout,
 *   };
 *
 * To change the main page from HomePage to Dashboard, use find_replace:
 *   Old: mainPage: "HomePage",
 *   New: mainPage: "Dashboard",
 *
 * The mainPage value must match a key in the PAGES object exactly.
 */
import { lazy } from 'react';
import __Layout from './Layout.jsx';

const About        = lazy(() => import('./pages/About'));
const AdminImport  = lazy(() => import('./pages/AdminImport'));
const Emergency    = lazy(() => import('./pages/Emergency'));
const Feedback     = lazy(() => import('./pages/Feedback'));
const FindCare     = lazy(() => import('./pages/FindCare'));
const Home         = lazy(() => import('./pages/Home'));
const HospitalDetail = lazy(() => import('./pages/HospitalDetail'));
const Hospitals    = lazy(() => import('./pages/Hospitals'));
const Results      = lazy(() => import('./pages/Results'));
const Privacy      = lazy(() => import('./pages/PrivacyPolicy'));
const Safety       = lazy(() => import('./pages/Safety'));
const Settings           = lazy(() => import('./pages/Settings'));
const SavedHospitals     = lazy(() => import('./pages/SavedHospitals'));
const InsuranceVault     = lazy(() => import('./pages/InsuranceVault'));
const EmergencyProfile   = lazy(() => import('./pages/EmergencyProfile'));
const CallGuide          = lazy(() => import('./pages/CallGuide'));
const TextTo911          = lazy(() => import('./pages/TextTo911'));

export const PAGES = {
    "About": About,
    "AdminImport": AdminImport,
    "Emergency": Emergency,
    "Feedback": Feedback,
    "FindCare": FindCare,
    "Home": Home,
    "HospitalDetail": HospitalDetail,
    "Hospitals": Hospitals,
    "Privacy": Privacy,
    "Results": Results,
    "Safety": Safety,
    "Settings": Settings,
    "SavedHospitals": SavedHospitals,
    "InsuranceVault": InsuranceVault,
    "EmergencyProfile": EmergencyProfile,
    "CallGuide": CallGuide,
    "TextTo911": TextTo911,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};