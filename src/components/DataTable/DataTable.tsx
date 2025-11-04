'use client';
import { useAppSelector } from '@/lib/store/hooks';
import { RootState } from '@/lib/store/store';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
} from '@mui/material';

export default function DataTable() {
  // 1. Get data and UI settings from the Redux "brain"
  const users = useAppSelector((state: RootState) => state.users.list);
  const columnVisibility = useAppSelector((state: RootState) => state.tableUi.columnVisibility);

  return (
    <Box>
      {/* We will add search and control buttons here later */}

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f4f4f4' }}>
            <TableRow>
              {/* 2. Dynamically create headers based on visibility */}
              {columnVisibility.name && <TableCell>Name</TableCell>}
              {columnVisibility.email && <TableCell>Email</TableCell>}
              {columnVisibility.age && <TableCell>Age</TableCell>}
              {columnVisibility.role && <TableCell>Role</TableCell>}
              {columnVisibility.department && <TableCell>Department</TableCell>}
              {columnVisibility.location && <TableCell>Location</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {/* 3. Loop over the users and create a row for each one */}
            {users.map((user) => (
              <TableRow key={user.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                {/* Dynamically create cells based on visibility */}
                {columnVisibility.name && <TableCell>{user.name}</TableCell>}
                {columnVisibility.email && <TableCell>{user.email}</TableCell>}
                {columnVisibility.age && <TableCell>{user.age}</TableCell>}
                {columnVisibility.role && <TableCell>{user.role}</TableCell>}
                {columnVisibility.department && <TableCell>{user.department}</TableCell>}
                {columnVisibility.location && <TableCell>{user.location}</TableCell>}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

       {/* We will add pagination here later */}
    </Box>
  );
}