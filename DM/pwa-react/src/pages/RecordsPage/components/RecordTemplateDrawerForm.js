import React, { useEffect, useState } from "react";
import { List, ListItemButton, Typography } from "@mui/material";
import { useFormikContext } from "formik";

export const RecordTemplateDrawerForm = ({ recordTemplates }) => {
  const [checked, setChecked] = useState({});
  const { values } = useFormikContext();

  useEffect(() => {}, [checked]);

  const handleSelectTemplate = (template) => {
    setChecked(template);
    values.selectedTemplate = template;
  };

  return (
      <List style={{ height: "100%", overflowY: "auto", overflowX: "hidden" }}>
        {recordTemplates.map((template) => (
            <ListItemButton
                key={template.id}
                sx={{
                  margin: "5px",
                  padding: 0,
                  backgroundColor: "#F4F4F4",
                  borderRadius: "5px",
                  "&.Mui-selected": {
                    backgroundColor: "#FFF",
                    border: "1px gray solid",
                    borderRadius: "5px",
                  },
                  "&.Mui-selected:hover": {
                    backgroundColor: "#FFF",
                  },
                }}
                autoFocus={false}
                onClick={() => handleSelectTemplate(template)}
                dense
                selected={checked?.id === template.id}
            >
              <Typography p={1} variant="subtitle1">
                {template.name}
              </Typography>
            </ListItemButton>
        ))}
      </List>
  );
};
