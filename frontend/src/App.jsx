import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AppRoutes from './routes/AppRoutes';
import { AuthProvider } from './context/AuthContext';
import { JobProvider } from './context/JobContext';
import SupportWidget from './components/common/SupportWidget';

function App() {
  return (
    <AuthProvider>
      <JobProvider>
        <Router>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              <AppRoutes />
            </main>
            <Footer />
            <SupportWidget />
          </div>
        </Router>
      </JobProvider>
    </AuthProvider>
  );
}

export default App;
