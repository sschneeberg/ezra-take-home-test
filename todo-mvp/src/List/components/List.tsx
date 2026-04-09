import { Box, Typography, Checkbox } from '@mui/material';
import { iconStyle, listContainerStyle, tasksContainerStyle, taskStyle } from '../../styles';
import { AddTaskButton } from '../../Task/components/AddTaskButton';

type ListProps = {
  title: string;
  id: number;
}

export const List = ({ title, id }: ListProps) => {

  // todo use query
  const tasks: Task[] = [{ id: 1, name: 'Item one', isCompleted: false }, { id: 2, name: 'Item two', isCompleted: true }]

  return (
    <Box sx={listContainerStyle}>
      <Typography variant="h4" sx={{ mb: 1 }}>{title}</Typography>
      <Box sx={tasksContainerStyle}>
        {tasks.map(task => (
          <Box key={task.id} sx={taskStyle}>
            <Checkbox checked={task.isCompleted} sx={{ '.MuiSvgIcon-root': iconStyle }}/>
            <Typography>{task.name}</Typography>
          </Box>
        ))}
        <AddTaskButton listId={id} />
      </Box>
    </Box>
    )
};
