import * as React from "react";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { CollegeCd } from "./Card";

export default function PopUp({ open, onClose, title, image, bullets, link }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          mx: { xs: 2, sm: 0 },
          my: 4,
        },
      }}
    >
      <DialogTitle
        sx={{
          position: "relative",
          py: 2,
          fontWeight: 700,
          fontSize: "1.25rem",
          textAlign: "center",
          color: "#0f172a",
        }}
      >
        {title || "College Details"}
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: "grey.600",
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: { xs: 2, md: 3 } }}>
        <CollegeCd
          title={title}
          image={image}
          bullets={bullets}
          link={link}
        />
      </DialogContent>
    </Dialog>
  );
}