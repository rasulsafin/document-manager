import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  List,
  MenuItem,
  Typography,
} from "@mui/material";
import { Field, FieldArray, useFormikContext } from "formik";
import { useSelector } from "react-redux";
import { Controls } from "../../../components/controls/Controls";
import { TemplateUpdateChildModal } from "./TemplateUpdateChildModal";
import { selectCurrentProject } from "../../../services/projectsSlice";
import { ReactComponent as CancelIcon } from "../../../assets/icons/cancel.svg";

import "./Template.css";

export const TemplateCreateForm = () => {
  const [addingFields, setAddingFields] = useState();
  const { values, setFieldValue } = useFormikContext();
  const FieldHelperRef = useRef();
  const ListFieldHelperRef = useRef();
  const currentProject = useSelector(selectCurrentProject);

  useEffect(() => {
    setFieldValue("projectId", currentProject);
  }, [currentProject, setFieldValue]);

  useEffect(() => {
    if (addingFields !== undefined && addingFields?.field) {
      const fillFields = addingFields?.field;
      if (fillFields.name !== "") {
        FieldHelperRef.current.push(fillFields);
      }
    }
    if (addingFields !== undefined && addingFields?.listFields.length !== 0) {
      const fillListFields = addingFields?.listFields.filter(
        (item) => item.name !== "" && item.name !== undefined,
      );
      if (fillListFields.length !== 0) {
        ListFieldHelperRef.current.push(...fillListFields);
      }
    }
  }, [addingFields]);

  return (
    <div>
      <Grid item style={{ width: "500px" }}>
        <InputLabel required>Название шаблона</InputLabel>
        <Field name="name" as={Controls.ValidationFormTextfield} />
        <Box
          sx={{
            marginTop: "40px",
          }}
        >
          <Typography variant="h5">Поля</Typography>
          <List
            style={{
              maxHeight: "400px",
              overflowY: "auto",
              // overflowX: "hidden",
            }}
          >
            <FieldArray
              name="fields"
              render={(arrayHelpers) => {
                FieldHelperRef.current = arrayHelpers;
                return (
                  <div>
                    {values?.fields?.map((field, index) => (
                      <div className="field-container" key={field.id || index}>
                        <InputLabel>{field.name}</InputLabel>
                        <div
                          style={{
                            display: "flex",
                          }}
                        >
                          <Field
                            placeholder={field.name}
                            name={`fields[${index}].data`}
                            as={Controls.ValidationFormTextfield}
                          />
                          <IconButton
                            onClick={() => arrayHelpers.remove(index)}
                          >
                            <CancelIcon />
                          </IconButton>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              }}
            />
            <FieldArray
              name="listFields"
              render={(arrayHelpers) => {
                ListFieldHelperRef.current = arrayHelpers;
                return (
                  <div>
                    {values?.listFields?.map((field, index) => (
                      <div className="field-container" key={field.id || index}>
                        <InputLabel>{field?.name}</InputLabel>
                        <div
                          style={{
                            display: "flex",
                          }}
                        >
                          <FormControl
                            size="small"
                            variant="outlined"
                            fullWidth
                          >
                            <InputLabel>Выберите вариант</InputLabel>
                            <Field
                              autoWidth={false}
                              name={`listFields[${index}].name`}
                              as={Controls.Select}
                            >
                              {field?.lists.map((list) => (
                                <MenuItem value={list} disabled>
                                  {list?.data}
                                </MenuItem>
                              ))}
                            </Field>
                          </FormControl>
                          <IconButton
                            onClick={() => arrayHelpers.remove(index)}
                          >
                            <CancelIcon />
                          </IconButton>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              }}
            />
          </List>
          <TemplateUpdateChildModal setAddingFields={setAddingFields} />
        </Box>
      </Grid>
    </div>
  );
};
