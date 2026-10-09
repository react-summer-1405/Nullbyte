import Primary from "../Primary";
import { Form, Formik } from "formik";
import InputAtom from "../../../atom/codeInput/InputAtom";
import userIcon from "../../../../assets/icon/user.png";
import passwordIcon from "../../../../assets/icon/password.png";
import CheckBox from "../../../atom/codeInput/CheckBox";
import Button from "../../../atom/button/Button";
const Step1 = () => {
  return (
    <div className="relative dark bg-form-background  right-100 flex gap-10 flex-col w-130 h-150 border-2 items-center justify-center">
      <Primary
        title={"ورود به حساب کاربری"}
        subTitle={"لطفا شماره موبایل یا ایمیل خود را وارد کنید"}
        className={" w-auto h-auto  "}
      />
      <Formik
        initialValues={{
          username: "",
          password: "",
        }}
      >
        <Form>
          <div className="flex flex-col gap-5">
            <InputAtom
              them={"default"}
              name="username"
              className={
                "w-105.75 rounded-xl text-[16px]  flex outline-none h-12.25 "
              }
              placeholder={"ایمیل یا شماره تماس"}
            >
              <img src={userIcon} />
            </InputAtom>
            <InputAtom
              them={"default"}
              name="password"
              className={
                "w-105.75 rounded-xl text-[16px]  flex outline-none h-12.25 "
              }
              placeholder={"رمز عبور"}
            >
              <img src={passwordIcon} />
            </InputAtom>
          </div>
          <CheckBox />
          <Button
            theme={"light_default_primary"}
            className={"w-105.75 h-12.75 dark rounded-xl "}
          >
            ارسال کد یکبار مصرف
          </Button>
        </Form>
      </Formik>
    </div>
  );
};

export default Step1;
