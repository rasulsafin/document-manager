import React, { useState } from "react";
import { Formik } from "formik";
import { useDispatch } from "react-redux";
import * as Yup from "yup";

import { Controls } from "../../../components/controls/Controls";
import { addNewRole } from "../../../services/rolesSlice";
import { getInitialValues } from "../utils/getInitialValues";
import { RoleCreateForm } from "./RoleCreateForm";

export const RoleCreateModal = (props) => {
  const { toggleModal } = props;
  const dispatch = useDispatch();
  const initialValues = getInitialValues();
  const [isOpen, setIsOpen] = useState(true);
  const title = "Создание роли";

  const toggleIt = () => {
    setIsOpen(false);
    toggleModal();
  };

  const validatinNameRole = Yup.object().shape({
    name: Yup.string()
      .min(3, "Минимум 3 символа")
      .max(150, "Максимум 150 символа")
      .required("Обязательное поле"),
  });

  return (
    <Controls.Modal open={isOpen} onClose={toggleIt}>
      <Formik
        initialValues={initialValues}
        validationSchema={validatinNameRole}
        onSubmit={(values, formikHelpers) => {
          dispatch(addNewRole(values));
          formikHelpers.resetForm();
          toggleIt();
        }}
      >
        {({ isValid, dirty }) => (
          <Controls.ModalForm>
            <Controls.ModalContent
              title={title}
              isWithActions="true"
              confirmButtonProps={{
                children: "Создать",
                disabled: !(isValid && dirty),
              }}
              cancelButtonProps={{ onClick: toggleIt }}
            >
              <RoleCreateForm toggleModal={toggleIt} />
            </Controls.ModalContent>
          </Controls.ModalForm>
        )}
      </Formik>
    </Controls.Modal>
  );
};
