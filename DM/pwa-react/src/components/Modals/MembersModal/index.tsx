import React, { useMemo, useState } from "react";
import { Field, Form, Formik } from "formik";
import { Box, Grid, List, TextField, Typography } from "@mui/material";
import { useDispatch } from "react-redux";
import { Controls } from "../../controls/Controls";
import { user } from "../../../locale/ru/user";
import SelectTemplate from "../../controls/SelectTemplate";
import { UserCreateChildModal } from "../../../pages/UsersPage/components/UserCreateChildModal";
import { userValidationSchema } from "./userValidationSchema.ts";
import { addNewUserWithProjects } from "../../../services/usersSlice";

const initialValues = {
  name: "",
  lastName: "",
  fathersName: "",
  login: "",
  email: "",
  hashedPassword: "",
  roleId: 1,
  position: "",
  organizationId: 1,
  projectsIds: [],
};

const ProjectItem = ({ project }: { project: Record<string, string> }) => (
  <Box
    sx={{
      backgroundColor: "#F4F4F4",
      margin: "4px",
      padding: "16px",
      borderRadius: "5px",
    }}
  >
    <Grid direction="column" container>
      <Grid item xs={2}>
        <span style={{ fontSize: "12px" }}>
          Участники: {project.users.length}
        </span>
      </Grid>
      <Grid item>
        <span style={{ fontWeight: "bold", wordBreak: "break-all" }}>{project.title}</span>
      </Grid>
    </Grid>
  </Box>
);

const Index = ({
  projects,
  roles,
  toggleModal,
}: {
  projects: Array<Record<string, string>>;
  roles: Array<Record<string, string>>;
  // eslint-disable-next-line no-unused-vars
  toggleModal: (value: boolean) => void;
}) => {
  const dispatch = useDispatch();
  const [addedProjects, setAddedProjects] = useState([]);

  const filterProjects = useMemo(() => {
    return projects.filter((project) =>
      addedProjects.some((id) => id === project.id),
    );
  }, [projects, addedProjects]);

  const handleClose = () => {
    toggleModal(false);
  };

  return (
    <Controls.Modal styles={{ width: "80%" }} open onClose={handleClose}>
      <Formik
        initialValues={initialValues}
        onSubmit={async (values) => {
         await dispatch(
              // @ts-ignore
            addNewUserWithProjects({ ...values, projectsIds: addedProjects }),
          );
         handleClose()
        }}
        validationSchema={userValidationSchema}
      >
        {({ errors, touched }) => (
          <Box
            component={Form}
            display="flex"
            gap={2}
            flexDirection="column"
            height="100%"
          >
            <Typography variant="h5" py={1}>
              Добавление участника
            </Typography>
            <Box display="flex" gap={2} sx={{ overflowX: "auto" }}>
              <Box
                display="flex"
                gap={2}
                flexDirection="column"
                width="60%"
                p={2}
              >
                <Field
                  name="lastName"
                  label={user.lastName}
                  as={TextField}
                  error={!!errors.lastName && touched.lastName}
                  helperText={touched.lastName && errors.lastName}
                />
                <Field
                  name="name"
                  as={TextField}
                  label={user.name}
                  error={!!errors.name && touched.name}
                  helperText={touched.name && errors.name}
                />
                <Field
                  name="fathersName"
                  as={TextField}
                  label={user.fathersName}
                  error={!!errors.fathersName && touched.fathersName}
                  helperText={touched.fathersName && errors.fathersName}
                />
                <Field
                  name="login"
                  as={TextField}
                  label={user.login}
                  error={!!errors.login && touched.login}
                  helperText={touched.login && errors.login}
                />
                <Field
                  name="email"
                  as={TextField}
                  label={user.email}
                  error={!!errors.email && touched.email}
                  helperText={touched.email && errors.email}
                />
                <Field
                  label="Роли"
                  options={roles.map(({ name, id }) => ({ name, id }))}
                  as={SelectTemplate}
                  name="roleId"
                />
                <Field
                  name="position"
                  as={TextField}
                  label={user.position}
                  error={!!errors.position && touched.position}
                  helperText={touched.position && errors.position}
                />
                <Field
                  name="hashedPassword"
                  as={TextField}
                  type="password"
                  label={user.password}
                  error={!!errors.hashedPassword && touched.hashedPassword}
                  helperText={touched.hashedPassword && errors.hashedPassword}
                />
                <Field name="organizationId" as={TextField} hidden />
              </Box>
              <Box width="40%">
                <Typography variant="h5">Доступ к проектам</Typography>
                <List>
                  {filterProjects
                    ? filterProjects.map((project) => (
                        <ProjectItem key={project.id} project={project} />
                      ))
                    : null}
                </List>
                <UserCreateChildModal
                  projects={projects}
                  setAddedProjects={setAddedProjects}
                />
              </Box>
            </Box>
            <Box display="flex" gap={1} marginTop="auto">
              <Controls.Button
                className="ml-0"
                color="primary"
                variant="contained"
                type="submit"
              >
                Сохранить
              </Controls.Button>
              <Controls.Button
                className="ml-0"
                variant="outlined"
                onClick={handleClose}
              >
                Отменить
              </Controls.Button>
            </Box>
          </Box>
        )}
      </Formik>
    </Controls.Modal>
  );
};

export default Index;
