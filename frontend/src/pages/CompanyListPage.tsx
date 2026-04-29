import { useState, useEffect } from 'react';
import { Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, CircularProgress, Box, Avatar, IconButton, Tooltip } from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon, Search as SearchIcon, Business as BusinessIcon } from '@mui/icons-material';
import { companyService } from '../api/services';
import type { Company } from '../types';
import { useNavigate } from 'react-router-dom';

export default function CompanyListPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    companyService.list()
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : (res.data as any).data;
        setCompanies(data || []);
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
          <Typography variant="h4" className="text-slate-900 mb-1">Entreprises</Typography>
          <Typography variant="body1" className="text-slate-500">
            Gérez les entreprises d'accueil et leurs informations.
          </Typography>
        </div>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          onClick={() => navigate('/companies/new')}
          className="rounded-xl shadow-indigo-100"
        >
          Nouvelle Entreprise
        </Button>
      </div>

      <TableContainer component={Paper} className="overflow-hidden border-none shadow-sm">
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow>
              <TableCell>Entreprise</TableCell>
              <TableCell>SIRET</TableCell>
              <TableCell>Ville</TableCell>
              <TableCell>Effectif</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {companies.map((company) => (
              <TableRow key={company.id} hover className="transition-colors group">
                <TableCell>
                  <div className="flex items-center space-x-3">
                    <Avatar sx={{ bgcolor: 'indigo.50', color: 'indigo.600' }}>
                      <BusinessIcon className="w-5 h-5" />
                    </Avatar>
                    <div>
                      <Typography variant="subtitle2" className="font-semibold text-slate-900">
                        {company.raisonSociale}
                      </Typography>
                      <Typography variant="caption" className="text-slate-400">
                        NAF: {company.codeNaf}
                      </Typography>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-slate-600 font-mono text-sm">{company.siret}</TableCell>
                <TableCell className="text-slate-600 font-medium">{company.adresseVille}</TableCell>
                <TableCell className="text-slate-600">{company.effectif} sal.</TableCell>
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
            {companies.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center" className="py-20">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                      <SearchIcon className="text-slate-300 w-8 h-8" />
                    </div>
                    <Typography variant="h6" className="text-slate-400 font-medium">
                      Aucune entreprise trouvée
                    </Typography>
                    <Typography variant="body2" className="text-slate-400 mb-6">
                      Commencez par ajouter votre première entreprise partenaire.
                    </Typography>
                    <Button 
                      variant="outlined" 
                      onClick={() => navigate('/companies/new')}
                    >
                      Ajouter une entreprise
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
