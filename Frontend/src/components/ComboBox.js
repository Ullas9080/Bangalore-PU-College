import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import { collegesArray } from "../config/data";
import { useState } from "react";
import PopUp from "../components/PopUp";
import { Box } from "@mui/material";

export default function ComboBox() {
  const [selectedCollege, setSelectedCollege] = useState(null);
  const [open, setOpen] = useState(false);

  const handleSelect = (event, newValue) => {
    setSelectedCollege(newValue);
    if (newValue) setOpen(true); 
  };

  return (
    <>
    <Box 
    sx={{display:"flex", alignItems:"center",justifyContent:"center"}}>
      <Autocomplete
        disablePortal
        options={collegesArray}
        getOptionLabel={(option) => option?.title || ""}
        isOptionEqualToValue={(option, value) => option.id === value.id}
        value={selectedCollege}
        onChange={handleSelect}
        sx={{ width: 300 }}
        renderInput={(params) => <TextField {...params} label="College" />}
      />

      {selectedCollege && (
        <PopUp
          open={open}
          onClose={() => setOpen(false)}
          title={selectedCollege.title}
          image={selectedCollege.image}
          link={selectedCollege.link}
          bullets={selectedCollege.bullets}
        />
      )}
      </Box>
    </>
  );
}