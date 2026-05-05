import { Container, CssBaseline, Typography, AppBar, Toolbar, Box } from '@mui/material';
import { Route, Routes, Link } from 'react-router-dom';
import CatalogPage from './pages/CatalogPage';
import PetDetailPage from './pages/PetDetailPage';

function App() {
  return (
    <Box className="min-h-screen bg-slate-50">
      <CssBaseline />
      <AppBar position="static" color="primary">
        <Toolbar>
          <Link to="/" className="text-white no-underline">
            <Typography variant="h6">Petstore</Typography>
          </Link>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" className="py-6">
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/pet/:id" element={<PetDetailPage />} />
        </Routes>
      </Container>
    </Box>
  );
}

export default App;
