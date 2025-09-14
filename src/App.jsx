import { Routes, Route } from "react-router-dom";
import InfitoLanding from "./InfitoLanding";
import FitnessOnboardingForm from "./pages/FitnessOnboardingForm";
import FitnessDashboard from "./pages/FitnessDashboard";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<InfitoLanding />} />
      <Route path="/form" element={<FitnessOnboardingForm />} />
      <Route path="/dashboard" element={<FitnessDashboard/>}/>
    </Routes>
  );
}
