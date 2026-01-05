import { Routes, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import CustomFoldEditor from '../pages/EditorPage';
import AboutPage from '../pages/AboutPage';
import ReactEditeorPage from '../pages/ReactEditeorPage';
import ReactEditorDiffPage from '../pages/ReactEditorDiffPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/editor" element={<CustomFoldEditor />} />
      <Route path="/react-editor" element={<ReactEditeorPage />} />
      <Route path="/diff" element={<ReactEditeorPage />} />
      <Route path="/react-editor-diff" element={<ReactEditorDiffPage />} />
      <Route path="/about" element={<AboutPage />} />
    </Routes>
  );
};

export default AppRoutes;