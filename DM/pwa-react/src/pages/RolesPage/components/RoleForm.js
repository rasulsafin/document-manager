import React, { useState } from "react";
import { Grid, TextField } from "@mui/material";
import { useDispatch } from "react-redux";
import { deleteRole, editRole } from "../../../services/rolesSlice";

import { getPermissionTypeName } from "../utils/getPermissionTypeName";
import { Controls } from "../../../components/controls/Controls";
import { ReactComponent as TrashIcon } from "../../../assets/icons/trashcan.svg";
import { ReactComponent as CancelIcon } from "../../../assets/icons/cancel.svg";
import { ReactComponent as EditIcon } from "../../../assets/icons/edit.svg";

import "../Roles.css";

export function CheckBoxRow(props) {
  const { permission, setPermissions, index, editRoleMode } = props;

  const styleCheckbox = {};

  function handleChangedPermission(key, IsChecked) {
    setPermissions({ ...permission, [key]: IsChecked });
  }

  const disable = !editRoleMode;

  return (
    <div className="container-role-checboxes">
      <div style={{ width: 70, paddingTop: 8 }}>
        {getPermissionTypeName(index)}
      </div>
      <div className="chechddd">
        <div className="role-checkbox">
          <Controls.Checkbox
            style={styleCheckbox}
            type="checkbox"
            checked={permission.create}
            disabled={disable}
            onChange={(e) =>
              handleChangedPermission("create", e.currentTarget.checked)
            }
          />
        </div>
        <div className="role-checkbox">
          <Controls.Checkbox
            style={styleCheckbox}
            type="checkbox"
            disabled={disable}
            checked={permission.read}
            onChange={(e) =>
              handleChangedPermission("read", e.currentTarget.checked)
            }
          />
        </div>
        <div className="role-checkbox">
          <Controls.Checkbox
            style={styleCheckbox}
            type="checkbox"
            disabled={disable}
            checked={permission.update}
            onChange={(e) =>
              handleChangedPermission("update", e.currentTarget.checked)
            }
          />
        </div>
        <div className="role-checkbox">
          <Controls.Checkbox
            style={styleCheckbox}
            type="checkbox"
            disabled={disable}
            checked={permission.delete}
            onChange={(e) =>
              handleChangedPermission("delete", e.currentTarget.checked)
            }
          />
        </div>
      </div>
    </div>
  );
}

export const RoleForm = (props) => {
  const { role, toggleModal } = props;
  const [titleRole, setTitleRole] = useState(role.name);
  const [editRoleMode, setEditRole] = useState(false);
  const [permissions, setPermissions] = useState(role.permissions);
  const dispatch = useDispatch();

  const removeRole = () => {
    dispatch(deleteRole(role.id));
    toggleModal();
  };

  const handelEditedRole = () => {
    setEditRole((prev) => !prev);
  };

  const cancelEdited = () => {
    setPermissions(role.permissions);
    handelEditedRole();
  };

  const saveEditedRole = () => {
    const updatedRole = {
      ...role,
      permissions,
    };

    dispatch(editRole(updatedRole));
    // TODO: запрос не работает
    handelEditedRole();
  };

  return (
    <Grid minWidth={400}>
      <CancelIcon onClick={toggleModal} className="role-close-btn" />
      <Grid direction="row" item container>
        <span style={{ color: "#B3B3B3" }}>Название роли</span>
        <TextField
          value={titleRole}
          onChange={(e) => setTitleRole(e.target.value)}
          variant="outlined"
          type="text"
          fullWidth
          disabled={!editRoleMode}
          size="small"
        />
      </Grid>
      <Grid item container style={{ marginTop: 20 }}>
        <Grid
          item
          container
          direction="row"
          spacing={2}
          style={{ marginBottom: 10 }}
        >
          <Grid item style={{ minWidth: "max-content" }}>
            <span>Модули</span>
          </Grid>
          <Grid item>
            <span>Создание</span>
          </Grid>
          <Grid item>
            <span>Просмотр</span>
          </Grid>
          <Grid item>
            <span>Изменение</span>
          </Grid>
          <Grid item>
            <span>Удаление</span>
          </Grid>
        </Grid>
      </Grid>
      <div>
        {Object.keys(permissions).map((key) => (
          <CheckBoxRow
            key={key}
            editRoleMode={editRoleMode}
            index={key}
            permission={permissions[key]}
            setPermissions={(newPermissions) =>
              setPermissions({
                ...permissions,
                [key]: { ...newPermissions },
              })
            }
          />
        ))}
      </div>
      {editRoleMode ? (
        <div className="refactor-container-role-btn">
          <Controls.Button
            className="archive-project-btn"
            onClick={saveEditedRole}
            style={{ background: "#2D2926", color: "#fff" }}
          >
            Сохранить
          </Controls.Button>
          <Controls.Button
            className="archive-project-btn"
            onClick={cancelEdited}
          >
            Отменить
          </Controls.Button>
        </div>
      ) : (
        <div className="remove-role-btn-container">
          <Controls.Button
            className="archive-project-btn"
            startIcon={<EditIcon />}
            onClick={handelEditedRole}
          >
            Редактировать
          </Controls.Button>
          <Controls.Button
            className="archive-project-btn"
            startIcon={<TrashIcon />}
            onClick={removeRole}
          >
            Удалить
          </Controls.Button>
        </div>
      )}
    </Grid>
  );
};
