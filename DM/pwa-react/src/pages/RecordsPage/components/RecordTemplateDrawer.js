import React, { useEffect } from "react";
import { Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { Controls } from "../../../components/controls/Controls";
import { RecordTemplateDrawerForm } from "./RecordTemplateDrawerForm";
import {
  fetchRecordTemplates,
  selectAllRecordTemplates,
  setCurrentRecordTemplate,
} from "../../../services/recordTemplatesSlice";
import { selectCurrentProject } from "../../../services/projectsSlice";

export const RecordTemplateDrawer = ({ openDrawer, onClose, toggleModal }) => {
  const dispatch = useDispatch();
  const currentProject = useSelector(selectCurrentProject);

  const title = "Выберите шаблон";
  const recordTemplates = useSelector(selectAllRecordTemplates);
  const initialValues = {
    selectedTemplate: null,
  };

  useEffect(() => {
    dispatch(fetchRecordTemplates(currentProject));
  }, [dispatch, currentProject]);

  return (
    <Controls.Drawer open={openDrawer} onClose={onClose}>
      <Formik
        initialValues={initialValues}
        onSubmit={(values) => {
          console.log("values", values);
          // formikHelpers.resetForm();
          onClose();
          toggleModal();
          dispatch(setCurrentRecordTemplate(values.selectedTemplate));
        }}
      >
        <Controls.DrawerForm>
          <Controls.DrawerContent
            onClose={onClose}
            title={title}
            isWithActions="true"
            cancelButtonProps={{ onClick: onClose }}
          >
            <RecordTemplateDrawerForm recordTemplates={recordTemplates} />
          </Controls.DrawerContent>
        </Controls.DrawerForm>
      </Formik>
    </Controls.Drawer>
  );
};
