import React, { useState } from "react";
import { Formik } from "formik";
import { useDispatch } from "react-redux";
import { Controls } from "../../../components/controls/Controls";
import { TemplateUpdateForm } from "./TemplateUpdateForm";
import { getInitialValuesFromData } from "../utils/getInitialValuesFromData";
import { updateTemplate } from "../../../services/recordTemplatesSlice";

export const TemplateUpdateModal = ({ toggleModal, template }) => {
  const [isOpen, setIsOpen] = useState(true);
  const dispatch = useDispatch();
  const initialValues = getInitialValuesFromData(template);
  const title = "Просмотр шаблона";

  const toggleIt = () => {
    setIsOpen(false);
    toggleModal();
  };

  return (
    <Controls.Modal open={isOpen} onClose={toggleIt} styles={{ width: "auto" }}>
      <Formik
        initialValues={initialValues}
        enableReinitialize="true"
        onSubmit={(values, formikHelpers) => {
          dispatch(updateTemplate(values));
          formikHelpers.resetForm();
          toggleIt();
        }}
      >
        {() => (
          <Controls.ModalForm>
            <Controls.ModalContent
              title={title}
              isWithActions="true"
              confirmButtonProps={{
                children: "Сохранить",
                disabled: initialValues.name.lenght <= 0,
              }}
              cancelButtonProps={{ onClick: toggleIt }}
            >
              <TemplateUpdateForm />
            </Controls.ModalContent>
          </Controls.ModalForm>
        )}
      </Formik>
    </Controls.Modal>
  );
};
