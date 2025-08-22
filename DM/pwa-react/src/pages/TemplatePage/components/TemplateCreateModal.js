import React, { useState } from "react";
import { Formik } from "formik";
import { useDispatch } from "react-redux";
import { Controls } from "../../../components/controls/Controls";
import { getInitialValues } from "../utils/getInitialValues";
import { TemplateCreateForm } from "./TemplateCreateForm";
import { addNewTemplate } from "../../../services/recordTemplatesSlice";

export const TemplateCreateModal = ({ toggleModal }) => {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(true);
  const initialValues = getInitialValues();
  const title = "Создание шаблона";

  const toggleIt = () => {
    setIsOpen(false);
    toggleModal();
  };

  return (
    <Controls.Modal open={isOpen} onClose={toggleIt} styles={{ width: "auto" }}>
      <Formik
        initialValues={initialValues}
        onSubmit={(values, formikHelpers) => {
          dispatch(addNewTemplate(values));
          formikHelpers.resetForm();
          toggleIt();
        }}
      >
        {({ values }) => (
          <Controls.ModalForm>
            <Controls.ModalContent
              title={title}
              isWithActions="true"
              confirmButtonProps={{
                children: "Создать",
                disabled: values.name.length === 0,
              }}
              cancelButtonProps={{ onClick: toggleIt }}
            >
              <TemplateCreateForm />
            </Controls.ModalContent>
          </Controls.ModalForm>
        )}
      </Formik>
    </Controls.Modal>
  );
};
