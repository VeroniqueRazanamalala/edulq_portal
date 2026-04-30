import { useState, useEffect } from 'react';
import { Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, CircularProgress, Box, Chip, IconButton, Tooltip } from '@mui/material';
import { Add as AddIcon, Visibility as VisibilityIcon, PictureAsPdf, Search as SearchIcon } from '@mui/icons-material';
import { contractService } from '../api/services';
import type { Contract } from '../types';
import { useNavigate } from 'react-router-dom';

export default function ContractListPage() {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    contractService.list()
      .then(res => {
        setContracts(res.data.data || []);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleDownloadPdf = async (id: string) => {
    try {
      await contractService.downloadPdf(id, `contrat-${id}.pdf`);
    } catch (error) {
      console.error('Erreur lors du téléchargement du PDF:', error);
    }
  };

  if (loading) return (
    <Box className="flex justify-center items-center h-[60vh]">
      <CircularProgress thickness={5} size={50} sx={{ color: 'primary.main' }} />
    </Box>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <Typography variant="h4" className="text-slate-900 mb-1">Contrats</Typography>
          <Typography variant="body1" className="text-slate-500">
            Suivez et gérez tous vos contrats d'apprentissage.
          </Typography>
        </div>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate('/contracts/new')}
          className="rounded-xl shadow-indigo-100"
        >
          Nouveau Contrat
        </Button>
      </div>

      <TableContainer component={Paper} className="overflow-hidden border-none shadow-sm">
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow>
              <TableCell>Apprenti</TableCell>
              <TableCell>Entreprise</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Période</TableCell>
              <TableCell>Rémunération</TableCell>
              <TableCell>Statut</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {contracts.map((contract) => (
              <TableRow key={contract.id} hover className="transition-colors group">
                <TableCell>
                  <Typography variant="subtitle2" className="font-semibold text-slate-900">
                    {contract.apprentice?.prenom} {contract.apprentice?.nom}
                  </Typography>
                  <Typography variant="caption" className="text-slate-400">
                    #{contract.id.slice(0, 8)}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" className="font-medium text-slate-700">
                    {contract.company?.raisonSociale}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip label={contract.type} size="small" variant="outlined" className="font-semibold" />
                </TableCell>
                <TableCell>
                  <div className="text-sm text-slate-600">
                    {new Date(contract.dateDebut).toLocaleDateString()} - {new Date(contract.dateFin).toLocaleDateString()}
                  </div>
                </TableCell>
                <TableCell className="font-medium text-slate-700">
                  {contract.remunerationBruteMensuelle} €
                </TableCell>
                <TableCell>
                  <Chip
                    label={contract.statut}
                    size="small"
                    color={contract.statut === 'VALIDE' ? 'success' : 'warning'}
                    className="font-bold rounded-lg"
                  />
                </TableCell>
                <TableCell align="right">
                  <div className="flex justify-end space-x-1">
                    <Tooltip title="Voir les détails">
                      <IconButton
                        size="small"
                        onClick={() => navigate(`/contracts/${contract.id}`)}
                        className="text-indigo-600 hover:bg-indigo-50"
                      >
                        <VisibilityIcon className="w-5 h-5" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Télécharger PDF">
                      <IconButton
                        size="small"
                        onClick={() => handleDownloadPdf(contract.id)}
                        className="text-slate-400 hover:text-slate-600"
                      >
                        <PictureAsPdf className="w-5 h-5" />
                      </IconButton>
                    </Tooltip>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {contracts.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center" className="py-20">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                      <SearchIcon className="text-slate-300 w-8 h-8" />
                    </div>
                    <Typography variant="h6" className="text-slate-400 font-medium">
                      Aucun contrat trouvé
                    </Typography>
                    <Typography variant="body2" className="text-slate-400 mb-6">
                      Commencez par créer votre premier contrat d'apprentissage.
                    </Typography>
                    <Button
                      variant="outlined"
                      onClick={() => navigate('/contracts/new')}
                    >
                      Créer un contrat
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
