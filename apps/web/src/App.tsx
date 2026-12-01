import "./App.css";

import { Navigate, Route, Routes } from "react-router-dom";

import HomePage from "@/features/home/HomePage";
import QuestionPage from "@/features/questionnaire/QuestionPage";
import { LibraryPage } from "@/features/library/LibraryPage";
import ResultsPage from "@/features/results/ResultsPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/questionnaire" element={<QuestionPage />} />
      <Route path="/biblioteca" element={<LibraryPage />} />
      <Route path="/resultados" element={<ResultsPage />} />
    </Routes>
  );
}

export default App;
