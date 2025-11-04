'use client';
import { useAppDispatch, useAppSelector } from '@/lib/store/hooks';
import { RootState } from '@/lib/store/store';
import { setColumnVisibility, ColumnVisibility } from '@/lib/store/features/tableUiSlice';
import {
  Modal,
  Box,
  Typography,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Button,
} from '@mui/material';

// Style for the modal box
const style = {
  position: 'absolute' as 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
};

// Props for the component
interface ManageColumnsModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ManageColumnsModal({ open, onClose }: ManageColumnsModalProps) {
  const dispatch = useAppAppDispatch();
  const columnVisibility = useAppSelector((state: RootState) => state.tableUi.columnVisibility);

  // Handler for changing a checkbox
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;
    dispatch(
      setColumnVisibility({
        column: name as keyof ColumnVisibility,
        isVisible: checked,
      })
    );
  };

  // Helper to capitalize first letter (e.g., "email" -> "Email")
  const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <Typography variant="h6" component="h2" gutterBottom>
          Manage Columns
        </Typography>
        <FormGroup>
          {/* Loop over the visibility settings and create a checkbox for each */}
          {Object.keys(columnVisibility).map((key) => (
            <FormControlLabel
              key={key}
              control={
                <Checkbox
                  checked={columnVisibility[key as keyof ColumnVisibility]}
                  onChange={handleChange}
                  name={key}
                />
              }
              label={capitalize(key)}
            />
          ))}
        </FormGroup>
        <Button onClick={onClose} sx={{ mt: 2 }} variant="contained">
          Close
        </Button>
      </Box>
    </Modal>
  );
}