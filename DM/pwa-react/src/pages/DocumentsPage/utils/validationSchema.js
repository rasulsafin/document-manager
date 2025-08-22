import * as Yup from "yup";

const documentValidationSchema = Yup.object().shape({
  name: Yup.string()
    .max(50, "Максимальное длина 50")
    .required("Обязательное поле"),
  description: Yup.string()
    .max(255, "Максимальное длина 255")
    .required("Обязательное поле"),
});

export default documentValidationSchema;
