import { Box, Typography } from '@mui/material';
import { cardContainerStyle } from '../../styles';

export const LoadingCard = () => {
  return (
    <Box sx={cardContainerStyle}>
      <Typography variant="h4" sx={{ mb: 1, mx: 3 }}>Loading task lists...</Typography>
    </Box>
  );
};
