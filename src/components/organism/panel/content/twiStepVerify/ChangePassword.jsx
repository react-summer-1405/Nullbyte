import { Formik, Form, ErrorMessage } from "formik";
import InputAtom from "../../../../atom/codeInput/InputAtom";
import Button from "../../../../atom/button/Button";
import eye from "../../../../../assets/icon/eye2.png";
import closeEye from "../../../../../assets/icon/eye.png";
import { useState } from "react";
import * as Yup from "yup";
import { useMutation } from "@tanstack/react-query";
import { changePassword } from "../../../../../core/service/Post";
import toast from "react-hot-toast";
import passwordIcon from "../../../../../assets/icon/password.png";

const ChangePassword = () => {
  const [show, setshow] = useState(false);
  const [show2, setshow2] = useState(false);
  const [show3, setshow3] = useState(false);

  const validation = Yup.object({
    oldPassword: Yup.string().required("بخش مورد نظر را تکمیل کنید"),
    newPassword: Yup.string()
      .required("فیلد مورد نظر راتکمیل کنید")
      .min(8, "رمز باید حداقل ۸ کاراکتر باشد ")
      .matches(/^[A-Za-z0-9]/, "کاراکتر را انگلیسی وارد کنید"),
    repeatPassword: Yup.string()
      .required("فیلد مورد نظر راتکمیل کنید")
      .min(8)
      .oneOf(
        [Yup.ref("newPassword")],
        "رمز عبور باید با تکرار رمز عبور یکسان باشد",
      )
      .matches(/^[A-Za-z0-9]/),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: changePassword,
  });
  const handleDataSubmit = (values) => {
    const loading = toast.loading("لطفا منتظر بمانید...");
    mutate(values, {
      onSuccess: (response) => {
        toast.dismiss(loading);
        if (response.data.success) {
          toast.success(response.data.message);
        } else {
          toast.error(response.data.message);
        }
      },
      onError: (error) => {
        toast.dismiss(loading);
        toast.error(error.response.data.message);
      },
    });
  };
  return (
    <div className="flex flex-col justify-start items-start ">
      <Formik
        initialValues={{
          oldPassword: "",
          newPassword: "",
          repeatPassword: "",
        }}
        validationSchema={validation}
        onSubmit={(values) => {
          console.log(values);

          handleDataSubmit(values);
        }}
      >
        <Form className="flex flex-col gap-5 justify-end items-start ">
          <div className="flex max-[700px]:flex-col p-4 max-[700px]:p-2 gap-15 ">
            <div dir="rtl" className="w-110 max-[700px]:w-90  flex flex-col gap-2  ">
              <label className="text-text-form  text-[16px] ">
                رمز عبور فعلی
              </label>
              <InputAtom
                name={"oldPassword"}
                type={show ? "text" : "password"}
                placeholder={"رمزعبور فعلی را وارد کنید"}
                className={
                  " outline-none rounded-xl flex  text-text-form p-3 placeholder:text-text-caption h-12"
                }
              >
                <img src={passwordIcon} alt="" />

                <img
                  onClick={() => {
                    setshow((prev) => !prev);
                  }}
                  src={show ? eye : closeEye}
                  className=" w-6 bottom-5 right-98 max-[700px]:right-80  z-1000 h-6 relative   opacity-50 cursor-pointer"
                />
              </InputAtom>
              <ErrorMessage
                component={"div"}
                className="text-danger-neutral p-1"
                name="oldPassword"
              />
            </div>
            <div className="flex flex-col gap-7 ">
              <div className="flex w-110 max-[700px]:w-90 gap-3 relative justify-start flex-col ">
                <label className="text-text-form  text-[16px]">
                  رمز عبور جدید
                </label>
                <InputAtom
                  type={show2 ? "text" : "password"}
                  name={"newPassword"}
                  placeholder={"رمز عبور جدید خود را وارد کنید"}
                  className={
                    "h-12 p-3 outline-none text-text-form placeholder:text-text-caption rounded-xl "
                  }
                >
                  <img src={passwordIcon} alt="" />

                  <img
                    onClick={() => {
                      setshow2((prev) => !prev);
                    }}
                    src={show2 ? eye : closeEye}
                    className=" w-6 bottom-5 right-98 max-[700px]:right-80  z-1000 h-6 relative   opacity-50 cursor-pointer"
                  />
                </InputAtom>
                <ErrorMessage
                  component={"div"}
                  className="text-danger-neutral "
                  name="newPassword"
                />
              </div>
              <div className="flex w-110 max-[700px]:w-90 gap-2 flex-col ">
                <label className="text-text-form  text-[16px]">
                  تکرار رمز عبور جدید{" "}
                </label>
                <InputAtom
                  dir="ltr"
                  name={"repeatPassword"}
                  type={show3 ? "text" : "password"}
                  placeholder={"رمز عبور جدید خود را وارد کنید"}
                  className={
                    "h-12 outline-none text-text-form p-3 placeholder:text-text-caption flex relative rounded-xl "
                  }
                >
                  <img src={passwordIcon} alt="" />

                  <img
                    onClick={() => {
                      setshow3((prev) => !prev);
                    }}
                    src={show3 ? eye : closeEye}
                    className=" w-6 bottom-5 right-98 max-[700px]:right-80 z-1000 h-6 relative   opacity-50 cursor-pointer"
                  />
                </InputAtom>
                <ErrorMessage
                  component={"div"}
                  className="text-danger-neutral  "
                  name="repeatPassword"
                />
              </div>
              <Button
                type={"submit"}
                theme={"light_default_primary"}
                disabled={isPending}
                className={
                  "bg-primary-default w-50  my-7 disabled:cursor-not-allowed  px-4 text-white rounded-2xl"
                }
              >
                {" "}
                تغییر رمز عبور{" "}
              </Button>
            </div>
          </div>

        </Form>
      </Formik>
    </div>
  );
};

export default ChangePassword;
