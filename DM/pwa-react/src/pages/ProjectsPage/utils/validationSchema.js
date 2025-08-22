import { object, string } from "yup";

export const projectValidationSchema = object({
  title: string()
    .required("Это поле обязательно для заполнения")
    .min(3, "Минимальная длина 3 символа")
    .max(150, "Максимальная длина 150 символов"),
});
