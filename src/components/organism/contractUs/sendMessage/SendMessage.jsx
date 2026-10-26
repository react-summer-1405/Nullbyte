import { Formik, Form } from "formik";
import InputAtom from "../../../atom/codeInput/InputAtom";
const SendMessage = () => {
  return (
    <div className="w-242 max-sm:h-152 max-sm:w-91 border p-10 flex flex-col gap-4   border-[#E1E1E1] h-117 drop-shadow-2xl rounded-4xl bg-landing-comment-background-cart ">
      <div>
        <h2 className="text-[30px] font-semibold text-text-header  ">
          برای ما پیام ارسال کنید
        </h2>
        <p className="text-text-caption max-sm:hidden text-[16px] ">
          آدرس ایمیل شما منتشر نخواهد شد. فیلدهای الزامی علامت گذاری شده اند *
        </p>
      </div>
      <Formik>
        <Form>
          <div className="flex flex-col gap-5">
            <InputAtom
              className={
                "w-212 h-58 rounded-xl max-sm:w-71  flex p-3   outline-none border border-[#E1E4E7] "
              }
            >
              <p className="text-send-message text-[16px]">متن پیام</p>
            </InputAtom>

            <div className="flex max-sm:flex-col gap-5">
              <InputAtom
                placeholder={"نام*"}
                className={
                  "w-67.5 p-3 h-12.5 placeholder-send-message text-[16px] outline-none border rounded-xl border-[#E1E4E7] "
                }
              />
              <InputAtom
                placeholder={"پست الکترونیک*"}
                className={
                  "w-67.5 p-3 h-12.5 placeholder-send-message text-[16px] outline-none rounded-xl border border-[#E1E4E7]"
                }
              />
              <InputAtom
                placeholder={"سایت اینترنتی*"}
                className={
                  "w-67.5 p-3 h-12.5 placeholder-send-message text-[16px] outline-none border border-[#E1E4E7] rounded-xl"
                }
              />
            </div>
          </div>
        </Form>
      </Formik>
    </div>
  );
};

export default SendMessage;
