import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <Router>
      <div className="App" style={{width: '100%',height: '100%'}}>
        <Navbar />
        <main style={{ padding: '20px',height: 'calc(100% - 60px)',width: '100%'}}>
          <AppRoutes />
        </main>
      </div>
    </Router>
  );
}

export default App;