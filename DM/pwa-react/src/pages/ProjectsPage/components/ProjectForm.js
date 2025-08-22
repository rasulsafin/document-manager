import React, { useEffect, useRef, useState } from "react";
import { Field, useFormikContext } from "formik";
import {
  Box,
  Grid,
  IconButton,
  InputLabel,
  List,
  Paper,
  styled,
  Typography,
} from "@mui/material";
import { Controls } from "../../../components/controls/Controls";
import { SearchAndSortUserToolbar } from "../../UsersPage/components/SearchAndSortUserToolbar";
import { UserCard } from "../../UsersPage/components/UserCard";
import { ReactComponent as CancelIcon } from "../../../assets/icons/cancel.svg";
import { FileItem } from "../../../components/upload/FileItem";
import { fileExtensions } from "../../../constants/fileExtensions";
import { ReactComponent as ClipIcon } from "../../../assets/icons/clip.svg";
import { ProjectCreateChildModal } from "./ProjectCreateChildModal";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: "#F4F4F4",
  padding: theme.spacing(2),
  textAlign: "left",
  color: theme.palette.text.secondary,
  marginBottom: "10px",
  boxShadow: "none",
}));

export const ProjectForm = ({ users }) => {
  const { setFieldValue } = useFormikContext();
  const uploadInputRef = useRef(null);
  const [addedUsers, setAddedUsers] = useState([]);

  const filterUsers = users.filter((user) =>
    addedUsers.some((id) => id === user.id),
  );

  const items = [];

  const handleInputChange = (e) => {
    console.log(e);
  };

  const removeUser = (id) => {
    const newaddedUsers = addedUsers.filter((userId) => userId !== id);
    setAddedUsers(newaddedUsers);
  };

  useEffect(() => {
    setFieldValue("userIds", addedUsers);
  }, [addedUsers, setFieldValue]);

  return (
    <div>
      <div className="project-modal-container">
        <Grid item xs={7} md={7} lg={7} style={{ minWidth: 370 }}>
          <InputLabel>Название проекта</InputLabel>
          <Field name="title" as={Controls.ValidationFormTextfield} />
          <Box
            sx={{
              marginTop: "40px",
            }}
          >
            <Typography variant="h5">
              Участники {filterUsers === null ? 0 : filterUsers.length}
            </Typography>
            <SearchAndSortUserToolbar />
            <List
              style={{
                // height: "300px",
                overflowY: "auto",
                overflowX: "hidden",
              }}
            >
              {filterUsers
                ? filterUsers.map((user) => (
                    <Grid alignItems="center" container key={user.id}>
                      <Grid item xs={10}>
                        <UserCard key={user.id} user={user} />
                      </Grid>
                      <Grid style={{ marginLeft: 10 }}>
                        <IconButton
                          aria-label="delete"
                          onClick={() => removeUser(user.id)}
                        >
                          <CancelIcon />
                        </IconButton>
                      </Grid>
                    </Grid>
                  ))
                : null}
            </List>
            <ProjectCreateChildModal
              users={users}
              setAddedUsers={setAddedUsers}
            />
          </Box>
        </Grid>
        <Grid item style={{ minWidth: "300px" }}>
          <Item style={{ paddingTop: 0 }}>
            <span>Модели</span>
            <List
              style={{
                overflowY: "auto",
                overflowX: "hidden",
                padding: 0,
              }}
            >
              {items === undefined &&
                items.map((file) => <FileItem key={file.index} file={file} />)}
            </List>
            <>
              <input
                ref={uploadInputRef}
                type="file"
                accept={fileExtensions}
                style={{ display: "none" }}
                onChange={handleInputChange}
              />
              <Controls.Button
                className="m-0 "
                sx={{ width: "100%" }}
                style={{ padding: "7px 10px" }}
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
          <Item>
            <span>План</span>
            <Controls.Button
              className="m-0"
              style={{ padding: "7px 10px" }}
              sx={{ width: "100%" }}
              startIcon={<ClipIcon />}
              variant="outlined"
              disabled
            >
              Выберите файл
            </Controls.Button>
          </Item>
        </Grid>
      </div>
    </div>
  );
};
