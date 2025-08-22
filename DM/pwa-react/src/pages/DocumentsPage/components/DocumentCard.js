import React from "react";
import { Button, Card, CardContent, Checkbox } from "@mui/material";
import Typography from "@mui/material/Typography";
import { formatDate } from "../../../utils/formatDate";
import TextPopopev from "../../../components/controls/TextPopopev";

export const DocumentCard = ({ document, checked, handleToggle }) => {
  const handleOpenModal = () => {
    console.log("open modal");
  };

  return (
    <Card>
      <CardContent sx={{ display: "flex" }}>
        <Checkbox
          edge="start"
          onChange={handleToggle(document.id)}
          checked={checked.indexOf(document.id) !== -1}
          inputProps={{ "aria-labelledby": document.id }}
          sx={{
            color: "#2D2926",
            "&.Mui-checked": {
              color: "#C32A2A",
            },
          }}
        />
        <Button
          small
          onClick={handleOpenModal}
          sx={{
            textTransform: "none",
            color: "#000",
            display: "flex",
            justifyContent: "space-between",
          }}
          fullWidth
        >
          <TextPopopev label={document.name} sx={{ maxWidth: "60%" }} />
          <Typography>{formatDate(document.createdAt)}</Typography>
        </Button>
      </CardContent>
    </Card>
  );
};
