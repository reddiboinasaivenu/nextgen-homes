import React from 'react';
import {
  Box,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';

const rubrics = [
  { id: 1, name: 'UI/UX Design & Visual Aesthetics' },
  { id: 2, name: 'Routing & Navigation' },
  { id: 3, name: 'Form Validation & Error Handling' },
  { id: 4, name: 'Authentication (Registration & Login)' },
  { id: 5, name: 'API Integration (Fetch / Axios)' },
  { id: 6, name: 'CRUD Operations' },
  { id: 7, name: 'Data Persistence (Local / Session Storage)' },
  { id: 8, name: 'Git Usage (Version Control)' },
  { id: 9, name: 'Code & React Concept Understanding (Questioning / Viva)' },
  { id: 10, name: 'Individual Contribution' },
];

const Rubrics = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Evaluation Rubrics
      </Typography>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>S#</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Rubrics</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rubrics.map((row) => (
              <TableRow
                key={row.id}
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {row.id}
                </TableCell>
                <TableCell>{row.name}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default Rubrics;
