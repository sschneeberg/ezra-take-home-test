import { Box, Typography } from '@mui/material';
import { List } from '../List/components/List';
import { AddTaskListButton } from '../List/components/AddTaskListButton';
import { pageContainerStyle } from '../styles';
import { LoadingCard } from './util/LoadingCard';
import { ErrorCard } from './util/ErrorCard';
import { EmptyStateCard } from './util/EmptyStateCard';

const PageTitle = () => (
  <Typography variant="h3" sx={{ mb: 2}}>
    Ezra's Task Lists
  </Typography>
);

export const TaskListPage = () => {
  // todo add redux
  const lists = [];
  const isLoadingLists = false;
  const errorLoadingLists = false;

  if (isLoadingLists) {
    return (
      <Box sx={pageContainerStyle}>
        <PageTitle />
        <LoadingCard />
      </Box>
    )
  }

  if (errorLoadingLists) {
    return (
      <Box sx={pageContainerStyle}>
        <PageTitle />
        <ErrorCard />
      </Box>
    )
  }

  if (!lists.length) {
    return (
      <Box sx={pageContainerStyle}>
        <PageTitle />
        <EmptyStateCard />
        <AddTaskListButton />
      </Box>
    )
  }

  return (
    <Box sx={pageContainerStyle}>
      <PageTitle />
      {lists.map(list => <List key={list.id} id={list.id} title={list.title} />)}
      <AddTaskListButton />
    </Box>
  )
}