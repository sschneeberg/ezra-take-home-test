import { Box, Typography, Checkbox } from '@mui/material';


type ListProps = {
  title: string;
  id: number;
}

export const List = ({ title, id }: ListProps) => {

  // todo add redux 
  const tasks: Task[] = [{ name: 'Item one', isCompleted: false }, { name: 'Item two', isCompleted: true }]

  return <Box>
    <Typography variant="h3">{title}</Typography>
    {tasks.map(task => (
      <>
        <Checkbox checked={task.isCompleted} />
        <Typography>{task.name}</Typography>
      </>
    ))}
  </Box>
}