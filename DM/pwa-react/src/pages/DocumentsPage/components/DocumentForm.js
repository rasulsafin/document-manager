import React, { useRef } from "react";
import { Grid, InputLabel, List, Paper, styled } from "@mui/material";

import { Field } from "formik";
import { Controls } from "../../../components/controls/Controls";

import { fileExtensions } from "../../../constants/fileExtensions";
import { ReactComponent as ClipIcon } from "../../../assets/icons/clip.svg";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: "#F4F4F4",
  padding: theme.spacing(2),
  textAlign: "left",
  color: theme.palette.text.secondary,
  marginBottom: "10px",
  boxShadow: "none",
}));

export const DocumentForm = () => {
  const uploadInputRef = useRef(null);

  return (
    <div>
      <Grid container spacing={2}>
        <Grid item container xs={6}>
          <Grid item xs={12} md={12} lg={12}>
            <InputLabel>Название документа</InputLabel>
            <Field name="name" as={Controls.ValidationFormTextfield} />
          </Grid>

          <Grid item xs={12} md={12} lg={12}>
            <InputLabel>Описание</InputLabel>
            <Field name="description" as={Controls.ValidationFormTextfield} />
          </Grid>
        </Grid>

        <Grid item container xs={6}>
          <Grid item xs={10}>
            <Item>
              <span>Документы</span>
              <List
                style={{
                  height: "150px",
                  overflowY: "auto",
                  overflowX: "hidden",
                }}
              />
              <>
                <input
                  ref={uploadInputRef}
                  type="file"
                  accept={fileExtensions}
                  style={{ display: "none" }}
                  // onChange={handleChange}
                />
                <Controls.Button
                  className="m-0 mt-1"
                  sx={{ width: "100%" }}
                  startIcon={<ClipIcon />}
                  variant="outlined"
                  disabled
                  onClick={() =>
                    uploadInputRef.current && uploadInputRef.current.click()
                  }
                >
                  Выберите файл
                </Controls.Button>
              </>
            </Item>
          </Grid>

          <Grid item xs={10}>
            <Item>
              <span>Фото и видео</span>
              <List
                style={{
                  height: "150px",
                  overflowY: "auto",
                  overflowX: "hidden",
                }}
              />
              <>
                <input
                  ref={uploadInputRef}
                  type="file"
                  accept={fileExtensions}
                  style={{ display: "none" }}
                  // onChange={handleChange}
                />
                <Controls.Button
                  className="m-0 mt-1"
                  sx={{ width: "100%" }}
                  startIcon={<ClipIcon />}
                  variant="outlined"
                  disabled
                  onClick={() =>
                    uploadInputRef.current && uploadInputRef.current.click()
                  }
                >
                  Выберите файл
                </Controls.Button>
              </>
            </Item>
          </Grid>
        </Grid>
      </Grid>
    </div>
  );
};
