import React from 'react';
import { Box, Button, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import { Link } from 'react-router-dom';
import HomeRepairServiceIcon from '@mui/icons-material/HomeRepairService';
import PriceCheckIcon from '@mui/icons-material/PriceCheck';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import PaletteIcon from '@mui/icons-material/Palette';

const features = [
  {
    title: 'Personalized Recommendations',
    description: 'Get tailored remodeling suggestions based on your property, budget, and preferences.',
    icon: <HomeRepairServiceIcon fontSize="large" color="primary" />,
  },
  {
    title: 'Transparent Pricing',
    description: 'Detailed cost breakdowns with flexible payment options including EMI.',
    icon: <PriceCheckIcon fontSize="large" color="primary" />,
  },
  {
    title: 'Expert Guidance',
    description: 'Professional advice on aesthetics, materials, and implementation.',
    icon: <SupportAgentIcon fontSize="large" color="primary" />,
  },
  {
    title: 'Cultural Design',
    description: 'Integrate Indian craftsmanship and cultural elements into your home.',
    icon: <PaletteIcon fontSize="large" color="primary" />,
  },
];

const Home = () => {
  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Hero Section */}
      <Box
        sx={{
          py: 10,
          textAlign: 'center',
          background: 'linear-gradient(to bottom, #FAF6F1, #FDFDFD)',
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="body2"
            sx={{ mb: 2, color: 'primary.main', fontWeight: 'bold' }}
          >
            &#10038; For Indian Middle-Class Homeowners
          </Typography>
          <Typography variant="h2" component="h1" gutterBottom>
            Transform Your Home,
            <br />
            <Typography component="span" variant="h2" color="primary">
              Enhance Your Property Value
            </Typography>
          </Typography>
          <Typography variant="h6" color="text.secondary" paragraph>
            Get personalized remodeling recommendations, aesthetic improvements,
            and expert guidance tailored to your budget and cultural preferences.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            size="large"
            component={Link}
            to="/login"
            sx={{ mr: 2, mt: 2 }}
          >
            Start Your Journey &rarr;
          </Button>
          <Button
            variant="outlined"
            color="primary"
            size="large"
            sx={{ mt: 2 }}
          >
            View Demo
          </Button>
        </Container>
      </Box>

      {/* Features Section */}
      <Box sx={{ py: 10, backgroundColor: '#fff' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" component="h2" align="center" gutterBottom>
            Why Choose NextGenHomes?
          </Typography>
          <Typography
            variant="subtitle1"
            align="center"
            color="text.secondary"
            paragraph
          >
            A comprehensive platform designed specifically for Indian homeowners
            seeking affordable and culturally appropriate home improvements.
          </Typography>
          <Grid container spacing={4} sx={{ mt: 5 }}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    textAlign: 'center',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                    borderRadius: 2,
                    p: 2,
                  }}
                >
                  <CardContent>
                    <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                    <Typography variant="h6" component="h3" gutterBottom>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
