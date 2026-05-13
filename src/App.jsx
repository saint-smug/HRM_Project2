import { Navigate, Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage.jsx';
import AssessmentPage from './pages/AssessmentPage.jsx';
import ResultsPage from './pages/ResultsPage.jsx';
import { AssessmentProvider } from './logic/AssessmentContext.jsx';

export default function App() {
  return (
    <AssessmentProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/assessment" element={<AssessmentPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AssessmentProvider>
  );
}
