import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import DashboardLayout from './layouts/DashboardLayout';
import LoginPage from './pages/LoginPage';
import ApprenticeListPage from './pages/ApprenticeListPage';
import CreateApprenticePage from './pages/CreateApprenticePage';
import CreateCompanyPage from './pages/CreateCompanyPage';
import CreateContractPage from './pages/CreateContractPage';
import ContractDetailPage from './pages/ContractDetailPage';
import ContractListPage from './pages/ContractListPage';
import CompanyListPage from './pages/CompanyListPage';

// Premium theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#6366f1', // Indigo 500
      light: '#818cf8',
      dark: '#4f46e5',
    },
    secondary: {
      main: '#f43f5e', // Rose 500
    },
    background: {
      default: '#f8fafc', // Slate 50
      paper: '#ffffff',
    },
    text: {
      primary: '#0f172a', // Slate 900
      secondary: '#64748b', // Slate 500
    },
  },
  typography: {
    fontFamily: '"Inter", "system-ui", "-apple-system", sans-serif',
    h4: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    button: {
      fontWeight: 600,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
          padding: '8px 16px',
        },
        containedPrimary: {
          background: 'linear-gradient(to bottom right, #6366f1, #4f46e5)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
          border: '1px solid #f1f5f9',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          backgroundColor: '#f8fafc',
          color: '#64748b',
          fontWeight: 600,
          textTransform: 'uppercase',
          fontSize: '0.75rem',
          letterSpacing: '0.05em',
        },
      },
    },
  },
});

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const token = localStorage.getItem('token');
  // For demo purposes, we'll allow access if no backend is present, 
  // but normally you'd check for token.
  // return token ? <>{children}</> : <Navigate to="/login" />;
  return <>{children}</>;
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route path="/" element={
            <PrivateRoute>
              <DashboardLayout>
                <div className="p-4">
                  <h1 className="text-2xl font-bold">Bienvenue sur EduLQ</h1>
                  <p className="text-gray-600">Sélectionnez une option dans le menu pour commencer.</p>
                </div>
              </DashboardLayout>
            </PrivateRoute>
          } />

          <Route path="/apprentices" element={
            <PrivateRoute>
              <DashboardLayout>
                <ApprenticeListPage />
              </DashboardLayout>
            </PrivateRoute>
          } />

          <Route path="/apprentices/new" element={
            <PrivateRoute>
              <DashboardLayout>
                <CreateApprenticePage />
              </DashboardLayout>
            </PrivateRoute>
          } />

          <Route path="/companies" element={
            <PrivateRoute>
              <DashboardLayout>
                <CompanyListPage />
              </DashboardLayout>
            </PrivateRoute>
          } />

          <Route path="/companies/new" element={
            <PrivateRoute>
              <DashboardLayout>
                <CreateCompanyPage />
              </DashboardLayout>
            </PrivateRoute>
          } />

          <Route path="/contracts" element={
            <PrivateRoute>
              <DashboardLayout>
                <ContractListPage />
              </DashboardLayout>
            </PrivateRoute>
          } />

          <Route path="/contracts/new" element={
            <PrivateRoute>
              <DashboardLayout>
                <CreateContractPage />
              </DashboardLayout>
            </PrivateRoute>
          } />

          <Route path="/contracts/:id" element={
            <PrivateRoute>
              <DashboardLayout>
                <ContractDetailPage />
              </DashboardLayout>
            </PrivateRoute>
          } />

          {/* Add more routes here for Companies and Contract forms */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
