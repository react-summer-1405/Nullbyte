import * as Yup from "yup";
import { Field, Form, Formik } from "formik";

const CodeInput = ({ className, them }) => {
  const inputThem = {
    default: "outline-primary-default",
    Error: "outline-danger-default",
  };
  const yupValidation = {};
  const initialValues = {};
  [1, 2, 3, 4, 5, 6].forEach((number) => {
    initialValues[`code${number}`] = "";
    yupValidation[`code${number}`] = Yup.string()
      .required()
      .matches(/^[0-9]$/);
  });

  const validation = Yup.object(yupValidation);

  const handleSubmit = (values) => {
    const verifyCode = Object.values(values).join("");
    console.log(verifyCode);
    console.log();
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validation}
      onSubmit={(values) => {
        handleSubmit(values);
        console.log("first");
      }}
    >
      {({ setFieldValue }) => (
        <Form className="flex gap-2.5 font-IranYekan">
          {[1, 2, 3, 4, 5, 6].map((number) => (
            <div key={number} className="flex items-center">
              <Field
                name={`code${number}`}
                type="text"
                maxLength={1}
                onChange={(e) => {
                  const value = e.target.value.replace(/[^0-9]/g, "");
                  setFieldValue(`code${number}`, value);
                }}
                className={`w-12   h-12 ${inputThem[them]} border-[1.5px] text-center font-semibold bg-input-background text-[20px]    rounded-xl border-rectangle-border ${className}`}
              />

              {number === 3 && (
                <span className="mx-2 w-2.5 border-t-2 border-neutral-300" />
              )}
            </div>
          ))}
        </Form>
      )}
    </Formik>
  );
};

export default CodeInput;
