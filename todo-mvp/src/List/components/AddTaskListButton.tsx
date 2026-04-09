import { Box, IconButton, TextField } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import CheckIcon from '@mui/icons-material/Check';
import { useState } from "react";
import { buttonContainerStyle } from "../../styles";

export const AddTaskListButton = () => {
  const [showTitleForm, setShowTitleForm] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState<string>('');

  const handleAddTaskList = () => {
    setShowTitleForm(true);
  };

  const handleTitleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setNewTitle(event.target.value);
  };

  const handleSaveTaskList = () =>{
    // todo use mutation
    setShowTitleForm(false);
  }

  return (
    <Box sx={buttonContainerStyle}>
      {showTitleForm && (
        <TextField 
          placeholder="New task list title"
          value={newTitle}
          onChange={handleTitleChange}
          sx={{ backgroundColor: 'white', borderRadius: 1}}
        />
      )}
      <IconButton 
        aria-label="Add new task list"
        size="large"
        color="inherit"
        onClick={showTitleForm ? handleSaveTaskList : handleAddTaskList}
        >
        {showTitleForm ? <CheckIcon /> : <AddIcon />}
      </IconButton>
    </Box>
  )
}
