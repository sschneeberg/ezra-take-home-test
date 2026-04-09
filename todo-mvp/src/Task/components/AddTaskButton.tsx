import { Box, IconButton, TextField } from "@mui/material";
import AddBoxOutlinedIcon from '@mui/icons-material/AddBoxOutlined';
import CheckBoxOutlinedIcon from '@mui/icons-material/CheckBoxOutlined';
import { useState } from "react";
import { iconStyle } from "../../styles";

export const AddTaskButton = ({ listId }: { listId : number }) => {
  const [showForm, setShowForm] = useState<boolean>(false);
  const [newTaskName, setNewTaskName] = useState<string>('');

  const handleAddTask = () => {
    setShowForm(true);
  };

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setNewTaskName(event.target.value);
  };

  const handleSaveTask = () =>{
    // todo use mutation
    setShowForm(false);
  }

  return (
    <Box sx={{ display: "flex", justifyContent: "flex-start", alignContent: "center", mt: 1 }}>
      <IconButton 
        aria-label="Add new task"
        onClick={showForm ? handleSaveTask : handleAddTask}
        sx={{
          '.MuiSvgIcon-root': iconStyle
        }}
        >
        {showForm ? <CheckBoxOutlinedIcon /> : <AddBoxOutlinedIcon />}
      </IconButton>
      {showForm && (
        <TextField 
          placeholder="New task name"
          value={newTaskName}
          onChange={handleNameChange}
          size="small"
          fullWidth
          sx={{ backgroundColor: 'white', borderRadius: 1}}
        />
      )}
    </Box>
  )
}
