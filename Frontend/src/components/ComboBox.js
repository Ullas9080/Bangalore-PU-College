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
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        mt: 4,
      }}
    >
      <Autocomplete
       
        disablePortal
        options={collegesArray}
        getOptionLabel={(option) => option?.title || ""}
        isOptionEqualToValue={(option, value) => option.id === value.id}
        value={selectedCollege}
        onChange={handleSelect}
        sx={{
          width: { xs: "100%", sm: 360 },
          maxWidth: 400,
          backgroundColor: "#fff",
          borderRadius: 2,
          "& .MuiOutlinedInput-root": {
            borderRadius: 2,
          },
          "& .MuiOutlinedInput-root.Mui-focused fieldset": {
            borderColor: "#4f46e5",
            borderWidth: 2,
          },
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Search College"
            placeholder="Type college name..."
            helperText="Select a college to view details"
          />
        )}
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
  );
}
