import { Formik, Form } from "formik";
import InputAtom from "../../atom/codeInput/InputAtom";
import Button from "../../atom/button/Button";
import phoneIcon from "../../../assets/icon/user.png";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { useMutation } from "@tanstack/react-query";
import { forgetPassword } from "../../../core/service/Post";
import toast from "react-hot-toast";
const useVerifyEmail = () => {
  return useMutation({
    mutationFn: forgetPassword,
  });
};
const ResetPasswordForm = () => {
  const navigate = useNavigate();
  const validation = Yup.object({
    email: Yup.string().email().required(),
  });

  const { mutate, isPending } = useVerifyEmail();

  const handleDataSubmit = (values) => {
    mutate(values, {
      onSuccess: (response) => {
        toast.success(response.data.message);
        navigate("/login");
      },
      onError: (error) => {
        toast.error(error.response.data.message);
      },
    });
  };

  return (
    <div className="flex flex-col gap-7">
      <Formik
        initialValues={{
          email: "",
          baseUrl: "http://localhost:5173/resetpassword",
        }}
        validationSchema={validation}
        onSubmit={(values) => {
          handleDataSubmit(values);
        }}
      >
        <Form className="flex flex-col justify-center items-center gap-10">
          <div className="flex   justify-center items-center    w-full">
            <InputAtom
              them={"default"}
              name="email"
              placeholder={"ایمیل خود را وارد کنید"}
              className=" border rounded-xl  text-[16px] flex outline-none h-11   max-h-12.25"
            >
              <img className="w-5 h-5" src={phoneIcon} />
            </InputAtom>
          </div>
          <Button
            theme={"light_default_primary"}
            className="
              w-[clamp(280px,75vw,373px)] h-12.75 max-w-105.75
              rounded-xl
            "
            type={"submit"}
            disabled={isPending}
          >
            ارسال کد یکبار مصرف
          </Button>
        </Form>
      </Formik>
      <div className="relative flex flex-wrap justify-center gap-1 text-[clamp(12px,3.5vw,16px)]">
        <p className="text-text-remember">حساب کاربری دارید؟</p>
        <Link to={"/login"} className="text-link-signup cursor-pointer">
          وارد شوید
        </Link>
      </div>
    </div>
  );
};

export default ResetPasswordForm;
