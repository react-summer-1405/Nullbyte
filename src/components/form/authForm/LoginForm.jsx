import { Formik, Form, ErrorMessage } from "formik";
import InputAtom from "../../atom/codeInput/InputAtom";
import userIcon from "../../../assets/icon/user.png";
import passwordIcon from "../../../assets/icon/password.png";
import CheckBox from "../../atom/codeInput/CheckBox";
import Button from "../../atom/button/Button";
import eye from "../../../assets/icon/eye2.png";
import closeEye from "../../../assets/icon/eye.png";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { loginVerify } from "../../../core/service/Post";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
const useVerifyLogin = () => {
  return useMutation({
    mutationFn: loginVerify,
  });
};

const LoginForm = () => {
  const [show, setshow] = useState(false);
  const [rememberMe, setrememberMe] = useState(false);
  const navigate = useNavigate();

  const validation = Yup.object({
    phoneOrGmail: Yup.string().required("فیلد نمی تواند خالی باشد"),
    password: Yup.string().required("فیلد نمی تواند خالی باشد"),
  });

  const { mutate, isPending } = useVerifyLogin();

  const handleDataSubmit = (values) => {
    const loading = toast.loading("لطفا منتظر بمانید...");
    mutate(values, {
      onSuccess: (response) => {
        toast.dismiss(loading);
        console.log("اطلاعات ورود کاربر:", response.data);

        toast.success(response.data.message);
        window.dispatchEvent(new Event("authChanged"));
        navigate("/");
      },
      onError: (error) => {
        console.log("خطای ورود:", error);
        toast.dismiss(loading);
        toast.error(error.response.data.message);
      },
    });
  };
  return (
    <div className=" flex flex-col justify-center items-center ">
      <Formik
        validationSchema={validation}
        initialValues={{
          phoneOrGmail: "",
          password: "",
          rememberMe: rememberMe,
        }}
        onSubmit={(values) => {
          handleDataSubmit(values);
        }}
      >
        <Form className="flex flex-col gap-5 w-full items-center">
          <div className="flex flex-col gap-5   w-[clamp(280px,70vw,380px)]">
            <div className="flex flex-col gap-1 ">
              <InputAtom
                them={"default"}
                name="phoneOrGmail"
                className="
                
                
                rounded-xl text-[16px] flex
                outline-none h-12.25
              "
                placeholder={"ایمیل یا شماره تماس"}
              >
                <img src={userIcon} />
              </InputAtom>
              <ErrorMessage
                className="text-danger-neutral p-1"
                name="phoneOrGmail"
                component={"div"}
              />
            </div>
            <div>
              <InputAtom
                them={"default"}
                name="password"
                className="
                rounded-xl  text-[16px] flex
                outline-none h-12.25
              "
                type={show ? "text" : "password"}
                placeholder={"رمز عبور"}
              >
                <img src={passwordIcon} />
                <img
                  onClick={() => {
                    setshow((prev) => !prev);
                  }}
                  src={show ? eye : closeEye}
                  className="relative bottom-5 right-85 opacity-50 cursor-pointer"
                />
              </InputAtom>
              <ErrorMessage
                className="text-danger-neutral p-1"
                name="password"
                component={"div"}
              />
            </div>
          </div>

          <div className="w-full flex justify-center ">
            <CheckBox
              text={"مرا به خاطر بسپار"}
              rememberMe={rememberMe}
              setrememberMe={setrememberMe}
            >
              <Link
                to={"/forgetpassword"}
                className="text-[16px]  text-text-neutral"
              >
                فراموشی رمز عبور
              </Link>
            </CheckBox>
          </div>

          <Button
            theme={"light_default_primary"}
            className="
              w-[clamp(200px,70vw,371px)] h-12.75
              rounded-xl
            "
            type={"submit"}
            disabled={isPending}
          >
            ارسال کد یکبار مصرف
          </Button>
          <div className="flex gap-1">
            <p className="text-input-text">حساب کاربری ندارید؟</p>
            <Link className="text-primary-default" to={"/sendverifymessage"}>
              ثبت نام
            </Link>
          </div>
        </Form>
      </Formik>
    </div>
  );
};

export default LoginForm;
