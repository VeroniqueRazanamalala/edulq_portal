import React, { useState } from 'react';
import { Typography, Paper, TextField, Button, Grid, Box, MenuItem } from '@mui/material';
import { apprenticeService } from '../api/services';
import { useNavigate } from 'react-router-dom';
import type { DiplomaLevel } from '../types';

export default function CreateApprenticePage() {
  const [formData, setFormData] = useState({
    civilite: 'M.',
    nom: '',
    prenom: '',
    dateNaissance: '',
    nir: '',
    adresseRue: '',
    adresseCodePostal: '',
    adresseVille: '',
    niveauDiplomePrepare: 'BAC' as DiplomaLevel,
  });
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apprenticeService.create(formData);
      navigate('/apprentices');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box sx={{ maxWidth: 'md' }}>
      <Typography variant="h4" className="mb-6">Nouvel Apprenti</Typography>
      <Paper className="p-8">
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                select
                fullWidth
                label="Civilité"
                value={formData.civilite}
                onChange={(e) => setFormData({ ...formData, civilite: e.target.value })}
                required
              >
                <MenuItem value="M.">M.</MenuItem>
                <MenuItem value="Mme">Mme</MenuItem>
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                fullWidth
                label="Prénom"
                value={formData.prenom}
                onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                fullWidth
                label="Nom"
                value={formData.nom}
                onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Date de Naissance"
                type="date"
                slotProps={{ inputLabel: { shrink: true } }}
                value={formData.dateNaissance}
                onChange={(e) => setFormData({ ...formData, dateNaissance: e.target.value })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="NIR (Optionnel)"
                value={formData.nir}
                onChange={(e) => setFormData({ ...formData, nir: e.target.value })}
                slotProps={{ htmlInput: { maxLength: 15 } }}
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
            <Grid size={12}>
              <TextField
                select
                fullWidth
                label="Niveau de Diplôme Préparé"
                value={formData.niveauDiplomePrepare}
                onChange={(e) => setFormData({ ...formData, niveauDiplomePrepare: e.target.value as DiplomaLevel })}
                required
              >
                <MenuItem value="CAP_BEP">CAP/BEP</MenuItem>
                <MenuItem value="BAC">BAC</MenuItem>
                <MenuItem value="BTS_DUT">BTS/DUT</MenuItem>
                <MenuItem value="LICENCE">LICENCE</MenuItem>
                <MenuItem value="MASTER_DOCTORAT">MASTER/DOCTORAT</MenuItem>
              </TextField>
            </Grid>
            <Grid size={12} className="flex justify-end space-x-4 pt-4">
              <Button onClick={() => navigate('/apprentices')}>Annuler</Button>
              <Button type="submit" variant="contained" className="px-8 shadow-indigo-100">
                Créer l'apprenti
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Box>
  );
}
