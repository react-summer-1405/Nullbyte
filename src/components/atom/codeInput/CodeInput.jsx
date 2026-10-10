import * as Yup from "yup";
import { Field, Form, Formik } from "formik";
import Button from "../button/Button";

const CodeInput = ({ className, them }) => {
  const inputThem = {
    default:
      "outline-primary-default focus:bg-white focus:border-primary-default",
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
    <div
      dir="ltr"
      className="flex  flex-col gap-10 relative bottom-10 justify-center items-center"
    >
      <Formik
        className={"flex flex-col"}
        initialValues={initialValues}
        validationSchema={validation}
        onSubmit={(values) => {
          handleSubmit(values);
          console.log("first");
        }}
      >
        {({ setFieldValue }) => (
          <Form className="flex w-[clamp(280px,360px,365px)] justify-center m-2  gap-2.5 font-IranYekan">
            {[1, 2, 3, 4, 5, 6].map((number) => (
              <div key={number} className="flex flex-row items-center">
                <Field
                  name={`code${number}`}
                  type="text"
                  maxLength={1}
                  onChange={(e) => {
                    const value = e.target.value.replace(/[^0-9]/g, "");
                    setFieldValue(`code${number}`, value);
                  }}
                  className={` ${inputThem[them]} border-[1.5px] text-center font-semibold bg-input-background text-[20px]    rounded-xl border-rectangle-border ${className}`}
                />

                {number === 3 && (
                  <span className="mx-2 w-2.5 border-t-2 border-neutral-300" />
                )}
              </div>
            ))}
          </Form>
        )}
      </Formik>
      <Button
        className={" h-12.75 rounded-xl w-[clamp(295px,70vw,380px)]  "}
        theme={"light_default_primary"}
      >
        تائید رمز یکبار مصرف
      </Button>
    </div>
  );
};

export default CodeInput;
