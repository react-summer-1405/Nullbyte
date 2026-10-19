import * as Yup from "yup";
import { useState } from "react";
import { Formik, Form } from "formik";
import InputAtom from "../../atom/codeInput/InputAtom";
import passwordIcon from "../../../assets/icon/password.png";
import eye from "../../../assets/icon/eye2.png";
import closeEye from "../../../assets/icon/eye.png";
import Button from "../../atom/button/Button";
import { useMutation } from "@tanstack/react-query";
import { setPassword } from "../../../core/service/Post";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
const SetPasswordForm = () => {
  const [show1, setshow1] = useState(false);
  const [show2, setshow2] = useState(false);
  const { code } = useParams();
  const validation = Yup.object({
    newPassword: Yup.string()
      .required()
      .matches(/[A-Za-z0-9]/),
    repeatNewPassword: Yup.string()
      .required()
      .oneOf([Yup.ref("newPassword")]),
  });

  const useSetPassword = () => {
    return useMutation({
      mutationFn: setPassword,
    });
  };
  const { mutate, isPending, isSuccess } = useSetPassword();
  const handleSubmitData = (values) => {
    mutate(values, {
      onSuccess: (responsive) => {
        toast.success(responsive.data.message);
      },
      onError: (error) => {
        toast.error(error.responsive.data.error);
      },
    });
  };
  return (
    <div>
      <Formik
        initialValues={{
          repeatNewPassword: "",
          newPassword: "",
          resetValue: code,
          gmail: "yasiin1092@gmail.com",
        }}
        validationSchema={validation}
        onSubmit={(values) => {
          handleSubmitData(values);
        }}
      >
        <Form className="flex flex-col gap-5 w-full items-center">
          <div className="flex flex-col gap-5   w-[clamp(280px,70vw,380px)]">
            <InputAtom
              them={"default"}
              name="newPassword"
              className="
                 box-border
                rounded-xl text-[16px] flex
                outline-none h-12.25
              "
              type={show1 ? "text" : "password"}
              placeholder={"رمز عبور خود را وارد کنید"}
            >
              <img src={passwordIcon} alt="" />

              <img
                onClick={() => {
                  setshow1((prev) => !prev);
                  console.log(show1);
                }}
                src={show1 ? eye : closeEye}
                className="relative bottom-5 right-85 opacity-50 cursor-pointer"
              />
            </InputAtom>
            <InputAtom
              them={"default"}
              name="repeatNewPassword"
              className="
                 box-border
                rounded-xl text-[16px] flex
                outline-none h-12.25
              "
              type={show2 ? "text" : "password"}
              placeholder={"تکرار رمز عبور خود "}
            >
              <img src={passwordIcon} />

              <img
                onClick={() => {
                  setshow2((prev) => !prev);
                }}
                src={show2 ? eye : closeEye}
                className="relative bottom-5 right-85 opacity-50 cursor-pointer"
              />
            </InputAtom>
          </div>

          <Button
            theme={"light_default_primary"}
            className="
              w-[clamp(280px,70vw,371px)] h-12.75
              rounded-xl
            "
            type={"submit"}
            disabled={isPending || isSuccess}
          >
            ثبت رمز عبور جدید
          </Button>
        </Form>
      </Formik>
    </div>
  );
};

export default SetPasswordForm;
