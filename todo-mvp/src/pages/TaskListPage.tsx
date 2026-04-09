import { Box, Typography } from '@mui/material';
import { List } from '../components/List';

export const TaskListPage = () => {

  // todo add redux
  const lists = [{ title: 'List one', id: 1 }];

  return (
    <Box>
      <Typography variant="h1">My to-do list</Typography>
      {lists.map(list => <List id={list.id} title={list.title} />)}
    </Box>
  )
}