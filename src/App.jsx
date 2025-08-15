import Navbar from './components/Navbar';
import Login from './components/Login';
import Home from './components/Home';
import Add from './components/Add';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<Add />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
