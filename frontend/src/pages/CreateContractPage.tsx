import React, { useState, useEffect } from 'react';
import { Typography, Paper, TextField, Button, Grid, Box, MenuItem, CircularProgress } from '@mui/material';
import { contractService, apprenticeService, companyService } from '../api/services';
import { useNavigate } from 'react-router-dom';
import type { ContractType, Apprentice, Company } from '../types';

export default function CreateContractPage() {
  const [formData, setFormData] = useState({
    apprenticeId: '',
    companyId: '',
    dateDebut: '',
    dateFin: '',
    dureeHebdomadaire: 35,
    dureeFormationHeures: 0,
    type: 'CDD' as ContractType,
    nombreAnneesExecution: 1,
    remunerationBruteMensuelle: 0,
  });
  
  const [apprentices, setApprentices] = useState<Apprentice[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loadingLists, setLoadingLists] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [appRes, compRes] = await Promise.all([
          apprenticeService.list(),
          companyService.list()
        ]);
        
        const appData = Array.isArray(appRes.data) ? appRes.data : (appRes.data as any).data;
        const compData = Array.isArray(compRes.data) ? compRes.data : (compRes.data as any).data;
        
        setApprentices(appData || []);
        setCompanies(compData || []);
      } catch (err) {
        console.error("Erreur lors du chargement des listes :", err);
      } finally {
        setLoadingLists(false);
      }
    };
    
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await contractService.create({
        ...formData,
        dureeHebdomadaire: Number(formData.dureeHebdomadaire),
        dureeFormationHeures: Number(formData.dureeFormationHeures),
        nombreAnneesExecution: Number(formData.nombreAnneesExecution),
        remunerationBruteMensuelle: Number(formData.remunerationBruteMensuelle),
      });
      const data = (res.data as any).data || res.data;
      navigate(`/contracts/${data.id}`);
    } catch (err) {
      console.error(err);
    }
  };

  if (loadingLists) {
    return (
      <Box className="flex justify-center items-center h-[60vh]">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 'md' }}>
      <Typography variant="h4" className="mb-6 text-slate-900 font-bold">Nouveau Contrat</Typography>
      <Paper className="p-8 rounded-2xl shadow-sm border border-slate-100">
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                select
                fullWidth
                label="Apprenti"
                value={formData.apprenticeId}
                onChange={(e) => setFormData({ ...formData, apprenticeId: e.target.value })}
                required
              >
                {apprentices.map((app) => (
                  <MenuItem key={app.id} value={app.id}>
                    {app.prenom} {app.nom}
                  </MenuItem>
                ))}
                {apprentices.length === 0 && (
                  <MenuItem disabled>Aucun apprenti disponible</MenuItem>
                )}
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                select
                fullWidth
                label="Entreprise"
                value={formData.companyId}
                onChange={(e) => setFormData({ ...formData, companyId: e.target.value })}
                required
              >
                {companies.map((comp) => (
                  <MenuItem key={comp.id} value={comp.id}>
                    {comp.raisonSociale}
                  </MenuItem>
                ))}
                {companies.length === 0 && (
                  <MenuItem disabled>Aucune entreprise disponible</MenuItem>
                )}
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Date de début"
                type="date"
                slotProps={{ inputLabel: { shrink: true } }}
                value={formData.dateDebut}
                onChange={(e) => setFormData({ ...formData, dateDebut: e.target.value })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Date de fin"
                type="date"
                slotProps={{ inputLabel: { shrink: true } }}
                value={formData.dateFin}
                onChange={(e) => setFormData({ ...formData, dateFin: e.target.value })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Durée hebdomadaire (h)"
                type="number"
                value={formData.dureeHebdomadaire}
                onChange={(e) => setFormData({ ...formData, dureeHebdomadaire: parseFloat(e.target.value) || 0 })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Durée totale formation (h)"
                type="number"
                value={formData.dureeFormationHeures}
                onChange={(e) => setFormData({ ...formData, dureeFormationHeures: parseInt(e.target.value) || 0 })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                select
                fullWidth
                label="Type de Contrat"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as ContractType })}
                required
              >
                <MenuItem value="CDD">CDD (Durée limitée)</MenuItem>
                <MenuItem value="CDI">CDI (Durée indéterminée)</MenuItem>
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Nombre d'années d'exécution"
                type="number"
                value={formData.nombreAnneesExecution}
                onChange={(e) => setFormData({ ...formData, nombreAnneesExecution: parseInt(e.target.value) || 0 })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Rémunération Brute Mensuelle (€)"
                type="number"
                value={formData.remunerationBruteMensuelle}
                onChange={(e) => setFormData({ ...formData, remunerationBruteMensuelle: parseFloat(e.target.value) || 0 })}
                required
              />
            </Grid>
            <Grid size={12} className="flex justify-end space-x-4 pt-4">
              <Button onClick={() => navigate('/contracts')} className="text-slate-500">Annuler</Button>
              <Button type="submit" variant="contained" className="px-8 shadow-indigo-100">
                Créer le contrat
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Box>
  );
}
