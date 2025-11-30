import React from 'react';
import { Box, Container, Typography, Card, CardContent, Grid } from '@mui/material';

const recommendations = [
  {
    title: 'Modern Apartment in Downtown',
    description: 'A beautiful and spacious apartment in the heart of the city.',
    price: '$2,000/month',
  },
  {
    title: 'Cozy Suburban House',
    description: 'A charming house with a backyard, perfect for a family.',
    price: '$3,500/month',
  },
  {
    title: 'Luxury Penthouse with a View',
    description: 'An exclusive penthouse with stunning city views.',
    price: '$7,000/month',
  },
];

const Recommendations = () => {
  return (
    <Box
      sx={{
        py: 4,
        flexGrow: 1,
      }}
    >
      <Container maxWidth="lg">
        <Typography variant="h4" component="h1" gutterBottom>
          Property Recommendations
        </Typography>
        <Grid container spacing={4}>
          {recommendations.map((rec, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card>
                <CardContent>
                  <Typography variant="h5" component="div">
                    {rec.title}
                  </Typography>
                  <Typography sx={{ mb: 1.5 }} color="text.secondary">
                    {rec.price}
                  </Typography>
                  <Typography variant="body2">
                    {rec.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Recommendations;