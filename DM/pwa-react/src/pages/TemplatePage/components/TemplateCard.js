import React from "react";
import {
  Checkbox,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import { formatDate } from "../../../utils/formatDate";
import { TemplateUpdateModal } from "./TemplateUpdateModal";
import { useModal } from "../../../hooks/useModal";
import TextPopopev from "../../../components/controls/TextPopopev";

export const TemplateCard = ({ template, handleToggle, checked }) => {
  const [openModal, toggleModal] = useModal();

  const handleOpenModal = () => {
    toggleModal(true);
  };

  return (
    <>
      <ListItem
        sx={{
          width: "425px",
          backgroundColor: "#FFF",
          margin: "10px",
          padding: "12px",
          borderRadius: "5px",
        }}
        dense
        key={template.id}
      >
        <Checkbox
          edge="start"
          onChange={handleToggle(template.id)}
          checked={checked.indexOf(template.id) !== -1}
          inputProps={{ "aria-labelledby": template.id }}
          sx={{
            "&.Mui-checked": {
              color: "#D1DC00",
            },
          }}
        />
        <ListItemButton onClick={handleOpenModal}>
            <ListItemText sx={{maxWidth: "60%"}}>
                <TextPopopev label={template.name}/>
            </ListItemText>
          <ListItemText
            primary={formatDate(template.createdAt)}
            primaryTypographyProps={{
              display: "flex",
              justifyContent: "end",
            }}
          />
        </ListItemButton>
      </ListItem>
      {openModal && (
        <TemplateUpdateModal toggleModal={toggleModal} template={template} />
      )}
    </>
  );
};
