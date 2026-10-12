import { Formik, Form } from "formik";
import Primary from "../Primary";
import InputAtom from "../../../atom/codeInput/InputAtom";
import phoneIcon from "../../../../assets/icon/phone.png";
import Button from "../../../atom/button/Button";
const ResetPassword1 = () => {
  return (
    <div
      className="      
        relative top-3 mx-auto
        flex flex-col items-center justify-start
        gap-8
        dark
        w-[clamp(300px,85vw,403px)]
        min-h-[clamp(400px,60vh,535px)]
        max-h-150
        px-4 py-8
        shadow-lg
        bg-form-background rounded-3xl  "
    >
      <Primary
        title={"فراموشی رمز عبور"}
        subTitle={"ایمیل خود را برای تغییر رمز درخواست وارد کنید"}
      />
      <div>
        <Formik>
          <Form className="flex flex-col justify-center items-center gap-10">
            <div className="flex   justify-center items-center    w-full">
              <InputAtom
                them={"default"}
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
            >
              ارسال کد یکبار مصرف
            </Button>
          </Form>
        </Formik>
      </div>
      <div className="relative flex flex-wrap justify-center gap-1 text-[clamp(12px,3.5vw,16px)]">
        <p className="text-text-remember">حساب کاربری دارید؟</p>
        <p className="text-link-signup cursor-pointer">وارد شوید</p>
      </div>
    </div>
  );
};

export default ResetPassword1;
