import React from 'react';
import { Box, Button, Container, TextField, Typography } from '@mui/material';

const Property = () => {
  return (
    <Box
      sx={{
        py: 4,
        flexGrow: 1,
      }}
    >
      <Container maxWidth="md">
        <Typography variant="h4" component="h1" gutterBottom>
          Submit a New Property
        </Typography>
        <Box component="form" noValidate autoComplete="off">
          <TextField
            label="Property Title"
            variant="outlined"
            margin="normal"
            required
            fullWidth
          />
          <TextField
            label="Description"
            variant="outlined"
            margin="normal"
            required
            fullWidth
            multiline
            rows={4}
          />
          <TextField
            label="Address"
            variant="outlined"
            margin="normal"
            required
            fullWidth
          />
          <TextField
            label="Price"
            variant="outlined"
            margin="normal"
            required
            fullWidth
            type="number"
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Submit Property
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Property;