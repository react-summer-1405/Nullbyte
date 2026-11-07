import { Formik, Form, ErrorMessage } from "formik";
import InputAtom from "../../atom/codeInput/InputAtom";
import Button from "../../atom/button/Button";
import phoneIcon from "../../../assets/icon/phone.png";
import * as Yup from "yup";
import { useMutation } from "@tanstack/react-query";
import { gmailVerify } from "../../../core/service/Post";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { setGmail } from "../../store/StateManager";
import { Link } from "react-router-dom";
const useGmailVerify = () => {
  return useMutation({
    mutationFn: gmailVerify,
  });
};

const SignUpForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const validation = Yup.object({
    gmail: Yup.string().email().required("فیلد مورد نظر را پر کنید"),
  });

  const { mutate, isPending } = useGmailVerify();

  const gmail = useSelector((state) => state.signUp.gmail);
  const handleSubmitData = (values) => {
    const loading = toast.loading("لطفا منتظر بمانید...");
    mutate(values, {
      onSuccess: (response) => {
        toast.dismiss(loading);
        toast.success(response.data.message);
        dispatch(setGmail(values.gmail));
        navigate("/sendcode");
      },
      onError: (error) => {
        toast.dismiss(loading);
        toast.error(error.response.data.message);
      },
    });
  };
  return (
    <div>
      <Formik
        initialValues={{
          gmail: "",
        }}
        validationSchema={validation}
        onSubmit={(values) => {
          handleSubmitData(values);
        }}
      >
        <Form className="flex flex-col justify-center items-center gap-10">
          <div className="flex   justify-center  flex-col   w-full">
            <InputAtom
              them={"default"}
              name={"gmail"}
              placeholder={"ایمیل "}
              className="  rounded-xl  text-[16px] flex outline-none h-11   max-h-12.25"
            >
              <img className="w-5 h-5" src={phoneIcon} />
            </InputAtom>
            <ErrorMessage
              component={"div"}
              name="gmail"
              className="text-danger-neutral p-1 "
            />
          </div>
          <Button
            theme={"light_default_primary"}
            className="
              w-[clamp(280px,75vw,373px)] h-12.75 max-w-105.75
              rounded-xl
              disabled:cursor-not-allowed
            "
            type={"submit"}
            disabled={isPending}
          >
            ارسال کد یکبار مصرف
          </Button>
          <div className="flex gap-2">
            <p className="text-default-text">حساب کاربری دارید؟</p>
            <Link className="text-primary-default" to="/login">
              وارد شوید
            </Link>
          </div>
        </Form>
      </Formik>
    </div>
  );
};

export default SignUpForm;
