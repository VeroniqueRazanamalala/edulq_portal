import React, { useState } from 'react';
import { TextField, Button, Typography, Paper, Container, InputAdornment, IconButton } from '@mui/material';
import { Visibility, VisibilityOff, EmailOutlined, LockOutlined } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { authService } from '../api/services';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await authService.login({ email, password });

      localStorage.setItem('token', res.data.data.token);
      navigate('/');
    } catch (err) {
      setError('Email ou mot de passe incorrect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Left Side - Visual */}
      <div className="hidden lg:flex lg:w-1/2 bg-indigo-600 p-12 flex-col justify-between items-start text-white relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-12">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
              <div className="w-5 h-5 bg-indigo-600 rounded-sm rotate-45" />
            </div>
            <Typography variant="h5" className="font-bold tracking-tight">
              EduLQ Portal
            </Typography>
          </div>

          <Typography variant="h2" className="font-bold mb-6 leading-tight">
            Gérez vos contrats <br /> d'apprentissage <br /> en un clin d'œil.
          </Typography>
          <Typography variant="h6" className="text-indigo-100 font-normal max-w-md">
            Une plateforme moderne et intuitive pour les centres de formation et les entreprises.
          </Typography>
        </div>

        <div className="relative z-10">
          <Typography variant="body2" className="text-indigo-200">
            © 2026 EduLQ. Tous droits réservés.
          </Typography>
        </div>

        {/* Decorative Circles */}
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-indigo-500 rounded-full opacity-20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-indigo-700 rounded-full opacity-40 blur-3xl" />
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <Container maxWidth="xs" className="px-0">
          <div className="mb-10 lg:hidden flex flex-col items-center">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg mb-4">
              <div className="w-6 h-6 bg-white rounded-sm rotate-45" />
            </div>
            <Typography variant="h4" className="font-bold text-slate-900">EduLQ Portal</Typography>
          </div>

          <div className="mb-8">
            <Typography variant="h4" className="font-bold text-slate-900 mb-2">Bon retour !</Typography>
            <Typography variant="body1" className="text-slate-500">Connectez-vous pour accéder à votre tableau de bord.</Typography>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <TextField
              fullWidth
              label="Adresse email"
              variant="outlined"
              placeholder="exemple@edulq.fr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlined className="text-slate-400 w-5 h-5" />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
            />
            <TextField
              fullWidth
              label="Mot de passe"
              type={showPassword ? 'text' : 'password'}
              variant="outlined"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlined className="text-slate-400 w-5 h-5" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                        {showPassword ? <VisibilityOff className="w-5 h-5" /> : <Visibility className="w-5 h-5" />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
            />

            <div className="flex justify-end">
              <Button variant="text" size="small" className="text-indigo-600 font-semibold">
                Mot de passe oublié ?
              </Button>
            </div>

            {error && (
              <Paper className="p-3 bg-rose-50 border-rose-100 border text-rose-600 text-sm text-center shadow-none rounded-xl">
                {error}
              </Paper>
            )}

            <Button
              fullWidth
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
              className="py-3.5 rounded-xl text-base shadow-lg shadow-indigo-100"
            >
              {loading ? 'Connexion en cours...' : 'Se connecter'}
            </Button>
          </form>

          <div className="mt-8 text-center">
            <Typography variant="body2" className="text-slate-500">
              Vous n'avez pas de compte ?{' '}
              <span className="text-indigo-600 font-bold cursor-pointer hover:underline">
                Contactez votre administrateur
              </span>
            </Typography>
          </div>
        </Container>
      </div>
    </div>
  );
}
