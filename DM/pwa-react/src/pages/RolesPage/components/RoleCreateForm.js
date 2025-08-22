import React, { useEffect } from "react";
import { Grid, InputLabel } from "@mui/material";
import { Field, FieldArray, useFormikContext } from "formik";
import { Controls } from "../../../components/controls/Controls";
import { role } from "../../../locale/ru/role";
import { ReactComponent as CancelIcon } from "../../../assets/icons/cancel.svg";

import "../Roles.css";

const permissionTitles = [
  "Project",
  "Item",
  "Record",
  "Template",
  "Role",
  "User",
  "Organization",
];

export const RoleCreateForm = ({ toggleModal }) => {
  const { values, setFieldValue } = useFormikContext();

  // Инициализация default permissions, если их нет
  useEffect(() => {
    if (!values.permissions || values.permissions.length === 0) {
      const initialPermissions = permissionTitles.map(() => ({
        create: false,
        read: false,
        update: false,
        delete: false,
      }));
      setFieldValue("permissions", initialPermissions);
    }
  }, [values.permissions, setFieldValue]);

  return (
    <>
      <Grid container minWidth={350}>
        <CancelIcon onClick={toggleModal} className="role-close-btn" />
        <Grid item xs={12}>
          <InputLabel>{role.name}</InputLabel>
          <Field name="name" as={Controls.ValidationFormTextfield} />
        </Grid>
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

        <FieldArray
          name="permissions"
          render={(arrayHelpers) => (
            <div>
              {permissionTitles.map((permission, index) => {
                // Получаем объект permissions или создаем дефолтный
                const permissionData = values.permissions[index] || {
                  roleId: index,
                  create: false,
                  read: false,
                  update: false,
                  delete: false,
                };

                return (
                  <Grid
                    container
                    direction="row"
                    key={permission}
                    style={{ flexWrap: "nowrap" }}
                  >
                    <Grid item style={{ minWidth: "70px", paddingTop: 10 }}>
                      <h6>{permission}</h6>
                    </Grid>
                    <Grid container direction="row">
                      {/* Чекбоксы для Create, Read, Update, Delete */}
                      {["create", "read", "update", "delete"].map((action) => {
                        const actionId = `${permission}-${action}`;
                        return (
                          <div key={action} className="role-checkbox">
                            <Controls.Checkbox
                              id={actionId}
                              type="checkbox"
                              name={`permissions[${index}].${action}`}
                              checked={permissionData[action] || false}
                              onChange={() => {
                                const newPermissions = [...values.permissions];

                                newPermissions[index] = {
                                  ...newPermissions[index],
                                  [action]: !newPermissions[index][action],
                                };
                                arrayHelpers.replace(
                                  index,
                                  newPermissions[index],
                                );
                              }}
                            />
                          </div>
                        );
                      })}
                    </Grid>
                  </Grid>
                );
              })}
            </div>
          )}
        />
      </Grid>
    </>
  );
};
