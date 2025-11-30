import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Typography,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { AddCircleOutline } from '@mui/icons-material';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import CategoryIcon from '@mui/icons-material/Category';
import FolderIcon from '@mui/icons-material/Folder';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';

const WelcomeCard = styled(Card)(({ theme }) => ({
  backgroundColor: '#FDFBFA',
  borderRadius: 12,
  padding: theme.spacing(3),
  marginBottom: theme.spacing(4),
  display: 'flex',
  alignItems: 'center',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
}));

const QuickActionCard = styled(Card)(({ theme }) => ({
  borderRadius: 12,
  padding: theme.spacing(3),
  textAlign: 'center',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
}));

const Dashboard = () => {
  const navigate = useNavigate();

  const handleUploadProperty = () => {
    navigate('/property');
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Welcome Message */}
      <WelcomeCard>
        <Box sx={{ mr: 2 }}>
          <Typography variant="h5" component="div">
            Welcome back, TARUN SAI GORANTLA!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Ready to enhance your property value?
          </Typography>
        </Box>
      </WelcomeCard>

      {/* Quick Actions */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2,
        }}
      >
        <Typography variant="h6">Quick Actions</Typography>
        <Button
          variant="outlined"
          startIcon={<AddCircleOutline />}
          onClick={handleUploadProperty}
        >
          New Property
        </Button>
      </Box>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <QuickActionCard>
            <UploadFileIcon sx={{ fontSize: 40, color: '#C75A3A' }} />
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Upload Property
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Add floor plans, photos, or videos
              </Typography>
            </CardContent>
          </QuickActionCard>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <QuickActionCard>
            <CategoryIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Browse Categories
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Explore remodeling options
              </Typography>
              <Chip label="Coming Soon" size="small" sx={{ mt: 1 }} />
            </CardContent>
          </QuickActionCard>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <QuickActionCard>
            <FolderIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
            <CardContent>
              <Typography variant="h6" gutterBottom>
                My Projects
              </Typography>
              <Typography variant="body2" color="text.secondary">
                View saved recommendations
              </Typography>
              <Chip label="Coming Soon" size="small" sx={{ mt: 1 }} />
            </CardContent>
          </QuickActionCard>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <QuickActionCard>
            <MonetizationOnIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Get Quote
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Request detailed pricing
              </Typography>
              <Chip label="Coming Soon" size="small" sx={{ mt: 1 }} />
            </CardContent>
          </QuickActionCard>
        </Grid>
      </Grid>

      {/* Your Properties */}
      <Typography variant="h6" sx={{ mb: 2 }}>
        Your Properties
      </Typography>
      <Card sx={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
        <CardContent sx={{ textAlign: 'center', p: 4 }}>
          <img
            src="/home-placeholder.png"
            alt="No properties"
            style={{ maxWidth: '150px', marginBottom: '16px' }}
          />
          <Typography variant="h6" gutterBottom>
            No properties yet
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Get started by adding your first property.
          </Typography>
          <Button
            variant="contained"
            onClick={handleUploadProperty}
          >
            Add Property
          </Button>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Dashboard;
