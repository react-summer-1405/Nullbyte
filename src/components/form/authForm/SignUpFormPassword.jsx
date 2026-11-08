import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import InputAtom from "../../atom/codeInput/InputAtom";
import userIcon from "../../../assets/icon/user.png";
import passwordIcon from "../../../assets/icon/password.png";
import eye from "../../../assets/icon/eye2.png";
import closeEye from "../../../assets/icon/eye.png";
import Button from "../../atom/button/Button";
import { useMutation } from "@tanstack/react-query";
import { registerNewMember } from "../../../core/service/Post";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const SignUpFormPassword = () => {
  const [show1, setshow1] = useState(false);
  const [show2, setshow2] = useState(false);

  const validation = Yup.object({
    phoneNumber: Yup.string()
      .required("فیلد مورد نظر راتکمیل کنید")
      .matches(/^09\d{9}$/, "شماره موبایل  را معتبر و انگلیسی وارد کنید"),
    password: Yup.string()
      .required("فیلد مورد نظر راتکمیل کنید")
      .min(8, "رمز باید حداقل ۸ کاراکتر باشد ")
      .matches(/^[A-Za-z0-9]/, "کاراکتر را انگلیسی وارد کنید"),
    repeatPassword: Yup.string()
      .required("فیلد مورد نظر راتکمیل کنید")
      .min(8)
      .oneOf(
        [Yup.ref("password")],
        "رمز عبور باید با تکرار رمز عبور یکسان باشد",
      )
      .matches(/^[A-Za-z0-9]/),
  });

  const navigate = useNavigate();
  const { mutate, isPending } = useMutation({
    mutationFn: registerNewMember,
  });
  const gmail = useSelector((state) => state.signUp.gmail);
  console.log(gmail);
  const handleDataSubmit = (values) => {
    const loading = toast.loading("لطفا منتظر بمانید...");
    mutate(
      { ...values, gmail: gmail },
      {
        onSuccess: (response) => {
          toast.dismiss(loading);
          toast.success(response.data.message);
          setTimeout(() => navigate("/login"), 1000);
        },
        onError: (error) => {
          toast.dismiss(loading);
          toast.error(error.response.data.message);
        },
      },
    );
  };
  return (
    <div>
      <Formik
        initialValues={{
          phoneNumber: "",
          password: "",
          repeatPassword: "",
        }}
        validationSchema={validation}
        onSubmit={(values) => {
          console.log(values);
          handleDataSubmit(values);
        }}
      >
        <Form className="flex flex-col gap-5 w-full items-center">
          <div className="flex flex-col gap-5   w-[clamp(280px,70vw,380px)]">
            <div>
              <InputAtom
                them={"default"}
                name="phoneNumber"
                className="
                mx-1
                countbar-none
                rounded-xl text-[16px] flex
                outline-none h-12.25
              "
                placeholder={" شماره موبایل"}
              >
                <img src={userIcon} />
              </InputAtom>
              <ErrorMessage
                component={"div"}
                name="phoneNumber"
                className="text-danger-neutral p-1"
              />
            </div>

            <div>
              <InputAtom
                them={"default"}
                name="password"
                className="
                 box-border
                rounded-xl text-[16px] flex
                outline-none h-12.25
                
              "
                type={show1 ? "text" : "password"}
                placeholder={"رمز عبور خود را وارد کنید"}
              >
                <img src={passwordIcon} />
                <img
                  onClick={() => {
                    setshow1((prev) => !prev);
                    console.log(show1);
                  }}
                  src={show1 ? eye : closeEye}
                  className="relative bottom-5 right-85 opacity-50 cursor-pointer"
                />
              </InputAtom>
              <ErrorMessage
                component={"div"}
                name="password"
                className="text-danger-neutral p-1"
              />
            </div>
            <div>
              <InputAtom
                them={"default"}
                name="repeatPassword"
                className="
                 box-border
                rounded-xl text-[16px] flex
                outline-none h-12.25
              "
                type={show2 ? "text" : "password"}
                placeholder={"تکرار رمز عبور خود "}
              >
                <img src={passwordIcon} alt="" />
                <img
                  onClick={() => {
                    setshow2((prev) => !prev);
                  }}
                  src={show2 ? eye : closeEye}
                  className="relative bottom-5 right-85 opacity-50 cursor-pointer"
                />
              </InputAtom>
              <ErrorMessage
                name="repeatPassword"
                component={"div"}
                className="text-danger-neutral p-1 "
              />
            </div>
          </div>

          <Button
            theme={"light_default_primary"}
            className="
              w-[clamp(280px,70vw,371px)] h-12.75
              rounded-xl
            "
            type={"submit"}
            disabled={isPending}
          >
            ثبت نام
          </Button>
        </Form>
      </Formik>
    </div>
  );
};

export default SignUpFormPassword;
