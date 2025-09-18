import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Accounting from './pages/Accounting';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/accounting" element={<Accounting />} />
      </Routes>
    </Router>
  );
}

export default App;
