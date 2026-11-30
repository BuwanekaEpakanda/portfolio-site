import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components";
import { About, Achievements, BeyondResearch, ProjectDetail, Projects, Publications } from "./pages";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<About />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:id" element={<ProjectDetail />} />
          <Route path="publications" element={<Publications />} />
          <Route path="beyond-research" element={<BeyondResearch />} />
          <Route path="achievements" element={<Achievements />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
