import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  ImageList,
  Typography,
} from "@mui/material";
import { Field, FieldArray, Form, Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import TextField from "@mui/material/TextField";
import styled from "@emotion/styled";
import { Controls } from "../../controls/Controls";
import SelectTemplate from "../../controls/SelectTemplate";
// @ts-ignore
import { ReactComponent as ClipIcon } from "../../../assets/icons/clip.svg";
import { MediaFileItem } from "../../upload/MediaFileItem.tsx";
import recordValidationSchema from "./recordValidationSchema.ts";
import { addNewRecord, editRecord } from "../../../services/recordsSlice.ts";
import { IRecordAnnotation } from "../../../pages/RecordsPage/interfaces/RecordCreateDto.ts";
import "./recordModalStyle.css";

interface IModal {
  open: boolean;
  // eslint-disable-next-line no-unused-vars
  toggleModal: (isOpen: boolean) => void;
  // eslint-disable-next-line react/require-default-props
  record?: any;
  // eslint-disable-next-line react/require-default-props
  annotation?: IRecordAnnotation;
}

const statusEnum = [
  { id: 1, name: "В работе", color: "#283BE8" },
  { id: 2, name: "Не определена", color: "#a9acc2" },
  { id: 3, name: "Открыта", color: "#d2052b" },
  { id: 4, name: "Готова", color: "#35c206" },
  { id: 5, name: "Перенесена", color: "#8451d0" },
  { id: 6, name: "Закрыта", color: "#060709" },
];

const priorityEnum = [
  { id: 1, name: "Низкая", color: "#283BE8" },
  { id: 2, name: "Средняя", color: "#a9acc2" },
  { id: 3, name: "Высокая", color: "#d2052b" },
];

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

const InputFileUpload = ({
  setFilesUpload,
}: {
  // eslint-disable-next-line no-unused-vars
  setFilesUpload: (files: FileList) => void;
}) => {
  return (
    <Button
      component="label"
      role={undefined}
      variant="outlined"
      tabIndex={-1}
      fullWidth
      sx={{ borderColor: "#000", color: "#000" }}
      startIcon={<ClipIcon />}
    >
      Выберите файл
      <VisuallyHiddenInput
        type="file"
        onChange={(event) => {
          if (event.target.files) setFilesUpload(event.target.files);
        }}
      />
    </Button>
  );
};

const convertBase64ToFile = (
  base64String: string,
  fileName: string,
  mimeType: any,
) => {
  try {
    if (!base64String.startsWith("data:")) {
      // eslint-disable-next-line no-param-reassign
      base64String = `data:${mimeType};base64,${base64String}`;
    }

    const byteString = atob(base64String.split(",")[1]);
    const mimeString = base64String.split(",")[0].split(":")[1].split(";")[0];

    const byteNumbers = new Array(byteString.length);
    for (let i = 0; i < byteString.length; i++) {
      byteNumbers[i] = byteString.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: mimeString });

    return new File([blob], fileName, { type: mimeString });
  } catch (error) {
    console.error("Failed to convert base64 to file:", error);
    return null;
  }
};

const Index = ({ open, toggleModal, record, annotation }: IModal) => {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [loader, setLoader] = useState(false);
  const dispatch = useDispatch();

  const currentRecordTemplate = useSelector((state: any) => {
    const recordTemplates = state.recordTemplates?.recordTemplates || [];
    const currentTemplate = state.recordTemplates?.currentRecordTemplate;

    if (record?.templateId) {
      return recordTemplates.find(
        (template: any) => template.id === record.templateId,
      );
    }

    return currentTemplate;
  });

  const handleCloseModal = () => {
    toggleModal(false);
  };

  const initialValues = {
    name: record?.name || "",
    description: record?.description || "",
    status: record?.status || statusEnum[0].id,
    priority: record?.priority || statusEnum[0].id,
    executor: record?.executor || "",
    fields: record ? record.fields : currentRecordTemplate?.fields,
    listFields: record ? record?.listFields : currentRecordTemplate?.listFields,
    modelID: record?.modelId || annotation?.modelId || null,
    annotation: record?.annotation || annotation || null,
  };

  // @ts-ignore
  if (record) initialValues.id = record.id;

  useEffect(() => {
    if (record?.files && record.files.length > 0) {
      const newFiles = record.files.map((fileData: any) =>
        convertBase64ToFile(
          fileData.data,
          fileData.fileName,
          fileData.mimetype,
        ),
      );
      // @ts-ignore
      setUploadedFiles((prevFiles) => [...prevFiles, ...newFiles]);
    }
  }, [record?.files]);

  return (
    <Controls.Modal open={open} onClose={handleCloseModal} zIndex={2147483644}>
      <Formik
        validationSchema={recordValidationSchema}
        initialValues={initialValues}
        onSubmit={async (values) => {
          try {
            setLoader(true);
            if (record) {
              // @ts-ignore
              await dispatch(editRecord({ ...values, files: uploadedFiles }));
            } else {
              // @ts-ignore
              await dispatch(addNewRecord({ ...values, files: uploadedFiles }));
            }
            toggleModal(false);
          } catch (error) {
            console.log(error);
          } finally {
            setLoader(false);
          }
        }}
      >
        {({ errors, touched, values, setFieldValue}) => (
          <Box
            component={Form}
            display="flex"
            gap={2}
            flexDirection="column"
            height="100%"
          >
            <Typography variant="h5" py={1}>
              {record ? "Просмотр задачи" : "Создание задачи"}
            </Typography>
            <Box display="flex" gap={2} sx={{ overflowX: "auto" }} p={1}>
              <Box width="60%" display="flex" gap={2} flexDirection="column">
                <Field
                  as={TextField}
                  error={!!errors.name && touched.name}
                  helperText={touched.name && errors.name}
                  label="Название задачи"
                  variant="outlined"
                  name="name"
                  disabled={loader}
                  fullWidth
                />
                <Field
                  as={TextField}
                  error={errors.description}
                  helperText={errors.description}
                  label="Описание"
                  disabled={loader}
                  variant="outlined"
                  name="description"
                />
                <Field
                  as={TextField}
                  disabled={loader}
                  label="Исполнитель"
                  variant="outlined"
                  name="executor"
                  fullWidth
                />
                <Field
                  label="Статус"
                  options={statusEnum}
                  disabled={loader}
                  as={SelectTemplate}
                  name="status"
                />
                <Field
                  label="Приоритет"
                  options={priorityEnum}
                  disabled={loader}
                  as={SelectTemplate}
                  name="priority"
                />
                <FieldArray
                  name="fields"
                  render={() => {
                    return (
                        // eslint-disable-next-line react/jsx-no-useless-fragment
                        <>
                          {values?.fields?.map(
                              (field: Record<string, string>, index: number) => (
                                  <Field
                                      key={field.id}
                                      className="recordField"
                                      label={field.name}
                                      as={TextField}
                                      disabled={loader}
                                      value={field.data}
                                      fullWidth
                                      onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                                        setFieldValue(`fields[${index}]`, {...field, data: event.target.value})
                                      }}
                                  />
                              ),
                          )}
                        </>
                    )
                  }}
                />
                <FieldArray
                  name="listFields"
                  render={() => {
                    return (
                      // eslint-disable-next-line react/jsx-no-useless-fragment
                      <>
                        {values?.listFields?.map(
                          (listField: any, index: number) => (
                            <Field
                              key={listField.id}
                              label={listField.name}
                              disabled={loader}
                              options={currentRecordTemplate.listFields.find(
                                (field: any) => field.id === listField.id).lists.map((list: any) => ({id: list.id, name: list.data}))}
                              as={SelectTemplate}
                              value={listField.selectedListId}
                              onChange={(
                                event: React.ChangeEvent<HTMLInputElement>,
                              ) => {
                                setFieldValue(`listFields[${index}]`, {
                                  ...listField,
                                  selectedListId: event.target.value,
                                });
                              }}
                            />
                          ),
                        )}
                      </>
                    );
                  }}
                />
              </Box>
              <Box width="40%">
                <Box
                  display="flex"
                  gap={1}
                  flexDirection="column"
                  sx={{
                    backgroundColor: "#F4F4F4",
                    padding: 2,
                    borderRadius: "4px",
                  }}
                >
                  <Typography variant="subtitle2">Файлы</Typography>
                  <ImageList cols={2} rowHeight={100}>
                    {uploadedFiles?.map((file) => (
                      <MediaFileItem
                        file={file}
                        removeUploadedFile={() => {
                          setUploadedFiles((prevState) =>
                            prevState.filter((f) => f.name !== file.name),
                          );
                        }}
                      />
                    ))}
                  </ImageList>
                  <InputFileUpload
                    setFilesUpload={(fileList: FileList) => {
                      const files = Array.from(fileList);
                      setUploadedFiles((prevState) => [...prevState, ...files]);
                    }}
                  />
                </Box>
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
                onClick={handleCloseModal}
              >
                Отменить
              </Controls.Button>
            </Box>
          </Box>
        )}
      </Formik>
      {loader && (
        <Box sx={{ position: "absolute", top: "50%", left: "50%" }}>
          <CircularProgress />
        </Box>
      )}
    </Controls.Modal>
  );
};

export default Index;
