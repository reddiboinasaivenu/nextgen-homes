import React from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Assessment, Edit, People, Rule } from '@mui/icons-material'; // Import Rule icon

const WelcomeCard = styled(Card)(({ theme }) => ({
  backgroundColor: '#FDFBFA',
  borderRadius: 12,
  padding: theme.spacing(3),
  marginBottom: theme.spacing(4),
  display: 'flex',
  alignItems: 'center',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
}));

const AdminActionCard = styled(Card)(({ theme }) => ({
  borderRadius: 12,
  padding: theme.spacing(3),
  textAlign: 'center',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
  },
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
}));

const AdminDashboard = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <WelcomeCard>
        <Box>
          <Typography variant="h5" component="div">
            Admin Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage properties, recommendations, and users.
          </Typography>
        </Box>
      </WelcomeCard>

      <Grid container spacing={4}>
        <Grid item xs={12} md={4}>
          <AdminActionCard>
            <Assessment sx={{ fontSize: 48, color: '#C75A3A', mb: 2 }} />
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Submitted Properties
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Review and manage new property submissions from users.
              </Typography>
            </CardContent>
          </AdminActionCard>
        </Grid>
        <Grid item xs={12} md={4}>
          <AdminActionCard>
            <Edit sx={{ fontSize: 48, color: '#C75A3A', mb: 2 }} />
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Manage Recommendations
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Create, edit, and assign remodeling recommendations.
              </Typography>
            </CardContent>
          </AdminActionCard>
        </Grid>
        <Grid item xs={12} md={4}>
          <AdminActionCard>
            <People sx={{ fontSize: 48, color: '#C75A3A', mb: 2 }} />
            <CardContent>
              <Typography variant="h6" gutterBottom>
                User Management
              </Typography>
              <Typography variant="body2" color="text.secondary">
                View and manage user accounts and roles.
              </Typography>
            </CardContent>
          </AdminActionCard>
        </Grid>
        <Grid item xs={12} md={4}>
          <Link to="/rubrics" style={{ textDecoration: 'none', width: '100%' }}>
            <AdminActionCard>
              <Rule sx={{ fontSize: 48, color: '#C75A3A', mb: 2 }} />
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Evaluation Rubrics
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  View the project evaluation criteria.
                </Typography>
              </CardContent>
            </AdminActionCard>
          </Link>
        </Grid>
      </Grid>
    </Container>
  );
};

export default AdminDashboard;
