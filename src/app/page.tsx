import { Container, Typography, Box } from '@mui/material';
import DataTable from '@/components/DataTable/DataTable'; // <-- 1. Import the new component

export default function Home() {
  return (
    <main>
      <Container maxWidth="xl" sx={{ paddingY: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Dynamic Data Table Manager
        </Typography>

        <Box sx={{ marginTop: 4 }}>
          <DataTable /> {/* <-- 2. Add the component here */}
        </Box>

      </Container>
    </main>
  );
}