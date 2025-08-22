import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Grid, InputLabel, Typography, MenuItem } from "@mui/material";

import { Controls } from "../../../components/controls/Controls";
import { profile } from "../../../locale/ru/profile";
import {
  editUser,
  fetchUsers,
  selectAllUsers,
} from "../../../services/usersSlice";
import { fetchRoles, selectAllRoles } from "../../../services/rolesSlice";

const styleInput = {
  backgroundColor: "#FFF",
  margin: "5px",
  padding: "10px",
  borderRadius: "5px",
};

const TextfieldWithCommonProps = (props) => (
  <Controls.FormTextfield {...props} fullWidth size="small" />
);

const SelectfieldWithCommonProps = (props) => (
  <Controls.Select {...props} fullWidth size="small" />
);

const ProfileForm = (props) => {
  const { userId, isEditMode = true, onChange, handlEditMode } = props;
  const users = useSelector(selectAllUsers);
  const allRoles = useSelector(selectAllRoles);
  const user = users.find((u) => u.id === Number(userId));
  const userRole = allRoles.filter((el) => el.id === user?.roleId);

  const [formData, setFormData] = useState({
    id: user?.id,
    name: user?.name ?? "",
    lastName: user?.lastName ?? "",
    fathersName: user?.fathersName ?? "",
    login: user?.login ?? "",
    email: user?.email ?? "",
    hashedPassword: user?.hashedPassword ?? "",
    position: user?.position ?? "",
    roleId: user?.roleId ?? 1,
    organizationId: "1",
  });

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchRoles());
    dispatch(fetchUsers());
  }, []);

  const saveChanges = () => {
    dispatch(editUser(formData));
    dispatch(fetchUsers());
    handlEditMode();
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    // Обновляем локальное состояние
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Вызываем внешний onChange, если он передан
    if (onChange) {
      onChange(name, value);
    }
  };

  return (
    <form>
      <Grid
        container
        spacing={2}
        style={{ maxWidth: "542px", paddingLeft: "10px" }}
      >
        <Grid item xs={12} sx={styleInput} style={{ paddingTop: "10px" }}>
          <InputLabel>{profile.name}</InputLabel>
          <TextfieldWithCommonProps
            value={formData.name}
            disabled={!isEditMode}
            name="name"
            type="text"
            onChange={handleChange}
          />
        </Grid>
        <Grid item xs={12} sx={styleInput} style={{ paddingTop: "10px" }}>
          <InputLabel>{profile.lastName}</InputLabel>
          <TextfieldWithCommonProps
            value={formData.lastName}
            name="lastName"
            type="text"
            disabled={!isEditMode}
            onChange={handleChange}
          />
        </Grid>
        <Grid item xs={12} sx={styleInput} style={{ paddingTop: "10px" }}>
          <InputLabel>{profile.fathersName}</InputLabel>
          <TextfieldWithCommonProps
            value={formData.fathersName}
            name="fathersName"
            type="text"
            disabled={!isEditMode}
            onChange={handleChange}
          />
        </Grid>
        <Grid item xs={12} sx={styleInput} style={{ paddingTop: "10px" }}>
          <InputLabel>{profile.position}</InputLabel>
          <TextfieldWithCommonProps
            value={formData.position}
            name="position"
            type="text"
            disabled={!isEditMode}
            onChange={handleChange}
          />
        </Grid>
        <Grid item xs={12} sx={styleInput} style={{ paddingTop: "10px" }}>
          <InputLabel>{profile.role}</InputLabel>
          {isEditMode ? (
            <SelectfieldWithCommonProps
              value={formData.roleId} // Используем id роли
              name="roleId"
              onChange={(e) =>
                handleChange({
                  target: { name: "roleId", value: e.target.value },
                })
              }
            >
              {allRoles.map((role) => (
                <MenuItem key={role.id} value={role.id}>
                  {role.name}
                </MenuItem>
              ))}
            </SelectfieldWithCommonProps>
          ) : (
            <TextfieldWithCommonProps
              value={userRole[0].name}
              name="roleId"
              type="text"
              disabled
            />
          )}
        </Grid>
        <Grid item xs={12} sx={styleInput} style={{ paddingTop: "10px" }}>
          <InputLabel>{profile.email}</InputLabel>
          <TextfieldWithCommonProps
            value={formData.email}
            name="email"
            type="email"
            disabled={!isEditMode}
            onChange={handleChange}
          />
          <Typography variant="body2">Сменить E-mail</Typography>
        </Grid>
        <Grid item xs={12} sx={styleInput} style={{ paddingTop: "10px" }}>
          <InputLabel>{profile.password}</InputLabel>
          <TextfieldWithCommonProps
            value={formData.password}
            name="hashedPassword"
            type="password"
            disabled={!isEditMode}
            onChange={handleChange}
          />
          <Typography variant="body2">Сменить пароль</Typography>
        </Grid>
      </Grid>
      {isEditMode && (
        <div className="saveBtnContainer">
          <div>
            <Controls.Button
              className="header-edit-Icon"
              variant="outlined"
              onClick={saveChanges}
              style={{ backgroundColor: "#2D2926", color: "#fff" }}
            >
              <div>Сохранить</div>
            </Controls.Button>
          </div>
          <div>
            <Controls.Button
              className="header-edit-Icon"
              variant="outlined"
              onClick={handlEditMode}
            >
              <div>Отменить</div>
            </Controls.Button>
          </div>
        </div>
      )}
    </form>
  );
};

export default ProfileForm;
