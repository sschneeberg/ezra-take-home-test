import { Box, Typography } from '@mui/material';
import { cardContainerStyle } from '../../styles';

export const EmptyStateCard = () => {
  return (
    <Box sx={cardContainerStyle}>
      <Typography variant="h5" sx={{ mb: 1, mx: 3 }}>You currently do not have any task lists</Typography>
      <Typography variant="h6" sx={{ mb: 1, mx: 3 }}>Click the add button below to get started</Typography>
    </Box>
  );
};
