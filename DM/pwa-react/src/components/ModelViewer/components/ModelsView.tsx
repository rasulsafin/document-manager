import styled from "@emotion/styled";
import React from "react";
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardHeader,
  CardMedia,
  Grid,
  IconButton,
  Typography,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  IModel,
  removeModels,
  selectModel,
  uploadedModels,
} from "../../../services/ModelsSlice.ts";
// @ts-ignore
import { ReactComponent as CancelIcon } from "../../../assets/icons/cancel.svg";
// @ts-ignore
import image from "../../../assets/icons/visibilityOffIcon.svg";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

const InputFileUpload = () => {
  const dispatch = useDispatch<any>();
  return (
    <Button
      component="label"
      role={undefined}
      variant="contained"
      tabIndex={-1}
      fullWidth
      sx={{backgroundColor:'#1F2122'}}
    >
      Загрузить
      <VisuallyHiddenInput
        type="file"
        onChange={(event) => {
          if (event.target.files) dispatch(uploadedModels(event.target.files));
        }}
        accept=".xkt"
      />
    </Button>
  );
};

const ModelsView = () => {
  const dispatch = useDispatch();
  // @ts-ignore
  const models = useSelector((state) => state.models.data);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
      }}
    >
      <Box display="flex" flexDirection="column" gap={2}>
        <Typography variant="h6">Модели</Typography>
        <Grid container spacing={2}>
          {models?.map((item: IModel) => {
            return (
              <Grid item xs={6} key={item.id}>
                <Card>
                  <CardHeader
                    sx={{ padding: "5px" }}
                    action={
                      <IconButton
                        aria-label="remove"
                        // @ts-ignore
                        onClick={() => dispatch(removeModels(item.id))}
                      >
                        <CancelIcon />
                      </IconButton>
                    }
                  />
                  <CardActionArea onClick={() => dispatch(selectModel(item))}>
                    <CardMedia component="img" height="100" src={image} />
                    <CardContent>
                      <Typography variant="body2" color="text.secondary">
                        {item.name}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Box>
      <InputFileUpload />
    </Box>
  );
};

export default ModelsView;
