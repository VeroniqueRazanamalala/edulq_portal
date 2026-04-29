import { useState, useEffect } from 'react';
import { Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, CircularProgress, Box, Avatar, IconButton, Tooltip } from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon, Search as SearchIcon } from '@mui/icons-material';
import { apprenticeService } from '../api/services';
import type { Apprentice } from '../types';
import { useNavigate } from 'react-router-dom';

export default function ApprenticeListPage() {
  const [apprentices, setApprentices] = useState<Apprentice[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    apprenticeService.list()
      .then(res => {
        // Handle both raw array and wrapped ApiResponse
        const data = Array.isArray(res.data) ? res.data : (res.data as any).data;
        setApprentices(data || []);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <Box className="flex justify-center items-center h-[60vh]">
      <CircularProgress thickness={5} size={50} sx={{ color: 'primary.main' }} />
    </Box>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <Typography variant="h4" className="text-slate-900 mb-1">Apprentis</Typography>
          <Typography variant="body1" className="text-slate-500">
            Gérez vos apprentis et leurs informations de contact.
          </Typography>
        </div>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          onClick={() => navigate('/apprentices/new')}
          className="rounded-xl shadow-indigo-100"
        >
          Nouvel Apprenti
        </Button>
      </div>

      <TableContainer component={Paper} className="overflow-hidden border-none shadow-sm">
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow>
              <TableCell>Apprenti</TableCell>
              <TableCell>Ville</TableCell>
              <TableCell>Diplôme</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {apprentices.map((apprentice) => (
              <TableRow key={apprentice.id} hover className="transition-colors group">
                <TableCell>
                  <div className="flex items-center space-x-3">
                    <Avatar sx={{ bgcolor: 'indigo.50', color: 'indigo.600', fontWeight: 600 }}>
                      {apprentice.nom[0]}{apprentice.prenom[0]}
                    </Avatar>
                    <div>
                      <Typography variant="subtitle2" className="font-semibold text-slate-900">
                        {apprentice.civilite} {apprentice.prenom} {apprentice.nom}
                      </Typography>
                      <Typography variant="caption" className="text-slate-400">
                        ID: {apprentice.id.slice(0, 8)}...
                      </Typography>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-slate-600 font-medium">{apprentice.adresseVille}</TableCell>
                <TableCell className="text-slate-600 italic">{apprentice.niveauDiplomePrepare}</TableCell>
                <TableCell align="right">
                  <div className="flex justify-end space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Tooltip title="Modifier">
                      <IconButton size="small" className="text-slate-400 hover:text-indigo-600">
                        <EditIcon className="w-4 h-4" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Supprimer">
                      <IconButton size="small" className="text-slate-400 hover:text-rose-600">
                        <DeleteIcon className="w-4 h-4" />
                      </IconButton>
                    </Tooltip>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {apprentices.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} align="center" className="py-20">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                      <SearchIcon className="text-slate-300 w-8 h-8" />
                    </div>
                    <Typography variant="h6" className="text-slate-400 font-medium">
                      Aucun apprenti trouvé
                    </Typography>
                    <Typography variant="body2" className="text-slate-400 mb-6">
                      Commencez par ajouter votre premier apprenti.
                    </Typography>
                    <Button 
                      variant="outlined" 
                      onClick={() => navigate('/apprentices/new')}
                    >
                      Ajouter un apprenti
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
