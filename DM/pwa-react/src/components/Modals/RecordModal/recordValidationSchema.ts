import * as Yup from "yup";

const recordValidationSchema = Yup.object().shape({
  name: Yup.string()
    .max(200, "Максимальное длина 200")
    .required("Обязательное поле"),
  description: Yup.string().max(1000, "Максимальное длина 1000"),
});

export default recordValidationSchema;
