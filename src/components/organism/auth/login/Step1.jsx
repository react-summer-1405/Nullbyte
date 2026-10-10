import Primary from "../Primary";
import { Form, Formik } from "formik";
import InputAtom from "../../../atom/codeInput/InputAtom";
import userIcon from "../../../../assets/icon/user.png";
import passwordIcon from "../../../../assets/icon/password.png";
import CheckBox from "../../../atom/codeInput/CheckBox";
import Button from "../../../atom/button/Button";

const Step1 = () => {
  return (
    <div
      className="
      
        relative top-16 mx-auto
        flex flex-col items-center justify-center
        gap-8
        w-[clamp(320px,80vw,403px)]
        min-h-[clamp(600px,85vh,725px)]
        px-4 py-8
        shadow-lg
        bg-form-background rounded-3xl  
      "
    >
      <Primary
        title={"ورود به حساب کاربری"}
        subTitle={"لطفا شماره موبایل یا ایمیل خود را وارد کنید"}
        className={"w-full h-auto "}
      />

      <Formik
        initialValues={{
          username: "",
          password: "",
        }}
      >
        <Form className="flex flex-col gap-5 w-full items-center">
          <div className="flex flex-col gap-5   w-[clamp(280px,70vw,380px)]">
            <InputAtom
              them={"default"}
              name="username"
              className="
                mx-1
                border
                rounded-xl text-[16px] flex
                outline-none h-12.25
              "
              placeholder={"ایمیل یا شماره تماس"}
            >
              <img src={userIcon} />
            </InputAtom>

            <InputAtom
              them={"default"}
              name="password"
              className="
                 box-border
                rounded-xl text-[16px] flex
                outline-none h-12.25
              "
              placeholder={"رمز عبور"}
            >
              <img src={passwordIcon} alt="" />
            </InputAtom>
          </div>

          <div className="w-full">
            <CheckBox />
          </div>

          <Button
            theme={"light_default_primary"}
            className="
              w-[clamp(200px,70vw,371px)] h-12.75
              rounded-xl
            "
          >
            ارسال کد یکبار مصرف
          </Button>
        </Form>
      </Formik>

      <div className="relative flex flex-wrap justify-center gap-1 text-[clamp(12px,3.5vw,16px)]">
        <p className="text-text-remember">حساب کاربری ندارید؟</p>
        <p className="text-link-signup cursor-pointer">ثبت نام</p>
      </div>
    </div>
  );
};

export default Step1;
