import { Box, Typography } from '@mui/material';
import { cardContainerStyle } from '../../styles';

export const ErrorCard = () => {
  return (
    <Box sx={cardContainerStyle}>
      <Typography variant="h5" sx={{ mb: 1, mx: 3 }}>We've encountered an error loading your task lists</Typography>
      <Typography variant="h6" sx={{ mb: 1, mx: 3 }}>Please refresh the page to try again</Typography>
    </Box>
  );
};
