import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import AddMarks from './components/AddMarks';
import ViewResult from './components/ViewResult';

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <span className="navbar-brand">VIT Result Management System</span>
          <div className="navbar-nav ms-auto">
            <NavLink to="/" className="nav-link">Add Marks</NavLink>
            <NavLink to="/result" className="nav-link">View Result</NavLink>
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<AddMarks />} />
        <Route path="/result" element={<ViewResult />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
