import React, { useState } from 'react';
import { Typography, Paper, TextField, Button, Grid, Box } from '@mui/material';
import { companyService } from '../api/services';
import { useNavigate } from 'react-router-dom';

export default function CreateCompanyPage() {
  const [formData, setFormData] = useState({
    raisonSociale: '',
    siret: '',
    codeNaf: '',
    conventionCollective: '',
    effectif: 0,
    opcoRattachement: '',
    adresseRue: '',
    adresseCodePostal: '',
    adresseVille: '',
  });
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await companyService.create({
        ...formData,
        effectif: Number(formData.effectif),
      });
      navigate('/companies');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box sx={{ maxWidth: 'md' }}>
      <Typography variant="h4" className="mb-6 text-slate-900 font-bold">Nouvelle Entreprise</Typography>
      <Paper className="p-8 rounded-2xl shadow-sm border border-slate-100">
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 8 }}>
              <TextField
                fullWidth
                label="Raison Sociale"
                value={formData.raisonSociale}
                onChange={(e) => setFormData({ ...formData, raisonSociale: e.target.value })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                fullWidth
                label="SIRET"
                value={formData.siret}
                onChange={(e) => setFormData({ ...formData, siret: e.target.value })}
                required
                slotProps={{ htmlInput: { maxLength: 14 } }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Code NAF"
                value={formData.codeNaf}
                onChange={(e) => setFormData({ ...formData, codeNaf: e.target.value })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Convention Collective"
                value={formData.conventionCollective}
                onChange={(e) => setFormData({ ...formData, conventionCollective: e.target.value })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Effectif"
                type="number"
                value={formData.effectif}
                onChange={(e) => setFormData({ ...formData, effectif: parseInt(e.target.value) || 0 })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="OPCO de Rattachement"
                value={formData.opcoRattachement}
                onChange={(e) => setFormData({ ...formData, opcoRattachement: e.target.value })}
                required
              />
            </Grid>
            <Grid size={12}>
              <TextField
                fullWidth
                label="Rue"
                value={formData.adresseRue}
                onChange={(e) => setFormData({ ...formData, adresseRue: e.target.value })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                fullWidth
                label="Code Postal"
                value={formData.adresseCodePostal}
                onChange={(e) => setFormData({ ...formData, adresseCodePostal: e.target.value })}
                required
                slotProps={{ htmlInput: { maxLength: 5 } }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 8 }}>
              <TextField
                fullWidth
                label="Ville"
                value={formData.adresseVille}
                onChange={(e) => setFormData({ ...formData, adresseVille: e.target.value })}
                required
              />
            </Grid>
            <Grid size={12} className="flex justify-end space-x-4 pt-4">
              <Button onClick={() => navigate('/companies')} className="text-slate-500">Annuler</Button>
              <Button type="submit" variant="contained" className="px-8 shadow-indigo-100">
                Créer l'entreprise
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Box>
  );
}
