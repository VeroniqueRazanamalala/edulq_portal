import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Typography, Paper, Button, Box, Divider, Chip, CircularProgress, Grid } from '@mui/material';
import { PictureAsPdf, CheckCircle, ArrowBack } from '@mui/icons-material';
import { contractService } from '../api/services';
import type { Contract } from '../types';
import { useNavigate } from 'react-router-dom';

export default function ContractDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [contract, setContract] = useState<Contract | null>(null);
  const [loading, setLoading] = useState(true);
  const [validating, setValidating] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      contractService.get(id)
        .then(res => {
          const data = (res.data as any).data || res.data;
          setContract(data);
        })
        .catch(err => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleValidate = async () => {
    if (!id) return;
    setValidating(true);
    try {
      await contractService.validate(id);
      const res = await contractService.get(id);
      const data = (res.data as any).data || res.data;
      setContract(data);
    } catch (err) {
      console.error(err);
    } finally {
      setValidating(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (id) {
      try {
        await contractService.downloadPdf(id, `contrat-${id}.pdf`);
      } catch (error) {
        console.error('Erreur lors du téléchargement du PDF:', error);
      }
    }
  };

  if (loading) return (
    <Box className="flex justify-center p-10">
      <CircularProgress thickness={5} size={50} />
    </Box>
  );
  
  if (!contract) return (
    <Box className="text-center p-10">
      <Typography variant="h6" color="textSecondary">Contrat non trouvé</Typography>
      <Button onClick={() => navigate('/')} className="mt-4">Retour</Button>
    </Box>
  );

  return (
    <div className="space-y-6">
      <Button 
        startIcon={<ArrowBack />} 
        onClick={() => navigate('/')}
        className="text-slate-500 hover:text-slate-900"
      >
        Retour au tableau de bord
      </Button>

      <Paper className="p-8 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Typography variant="h4" className="font-bold text-slate-900">
                Contrat {contract.type}
              </Typography>
              <Chip 
                label={contract.statut} 
                color={contract.statut === 'VALIDE' ? 'success' : 'warning'} 
                className="font-bold rounded-lg"
              />
            </div>
            <Typography variant="body1" className="text-slate-500">
              ID: {contract.id}
            </Typography>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <Button 
              fullWidth
              variant="outlined" 
              startIcon={<PictureAsPdf />}
              onClick={handleDownloadPdf}
              className="rounded-xl border-slate-200 text-slate-700"
            >
              Générer PDF Cerfa
            </Button>
            {contract.statut === 'BROUILLON' && (
              <Button 
                fullWidth
                variant="contained" 
                color="success" 
                startIcon={<CheckCircle />}
                onClick={handleValidate}
                disabled={validating}
                className="rounded-xl shadow-lg shadow-emerald-100"
              >
                {validating ? 'Validation...' : 'Valider'}
              </Button>
            )}
          </div>
        </div>

        <Divider className="my-8" />

        <Grid container spacing={6}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6" className="text-slate-900 font-bold mb-4 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-indigo-600 rounded-full" />
              Détails temporels
            </Typography>
            <div className="space-y-3 bg-slate-50 p-6 rounded-2xl">
              <div className="flex justify-between">
                <Typography className="text-slate-500">Date de début</Typography>
                <Typography className="font-semibold text-slate-900">{new Date(contract.dateDebut).toLocaleDateString()}</Typography>
              </div>
              <div className="flex justify-between">
                <Typography className="text-slate-500">Date de fin</Typography>
                <Typography className="font-semibold text-slate-900">{new Date(contract.dateFin).toLocaleDateString()}</Typography>
              </div>
              <div className="flex justify-between">
                <Typography className="text-slate-500">Durée hebdo</Typography>
                <Typography className="font-semibold text-slate-900">{contract.dureeHebdomadaire}h</Typography>
              </div>
              <div className="flex justify-between">
                <Typography className="text-slate-500">Exécution</Typography>
                <Typography className="font-semibold text-slate-900">{contract.nombreAnneesExecution} an(s)</Typography>
              </div>
            </div>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6" className="text-slate-900 font-bold mb-4 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-emerald-500 rounded-full" />
              Conditions financières
            </Typography>
            <div className="space-y-3 bg-emerald-50/30 p-6 rounded-2xl border border-emerald-100">
              <div className="flex justify-between items-center">
                <Typography className="text-emerald-700">Rémunération brute mensuelle</Typography>
                <Typography variant="h5" className="font-bold text-emerald-900">
                  {contract.remunerationBruteMensuelle} €
                </Typography>
              </div>
            </div>
          </Grid>
          
          <Grid size={12}>
            <Typography variant="h6" className="text-slate-900 font-bold mb-4">Relations</Typography>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <Paper className="p-4 bg-slate-50/50 shadow-none border border-slate-100 flex justify-between items-center">
                  <Typography className="text-slate-500">Apprenti</Typography>
                  <Typography className="font-medium text-slate-900">{contract.apprenticeId}</Typography>
               </Paper>
               <Paper className="p-4 bg-slate-50/50 shadow-none border border-slate-100 flex justify-between items-center">
                  <Typography className="text-slate-500">Entreprise</Typography>
                  <Typography className="font-medium text-slate-900">{contract.companyId}</Typography>
               </Paper>
            </div>
          </Grid>
        </Grid>
      </Paper>
    </div>
  );
}
