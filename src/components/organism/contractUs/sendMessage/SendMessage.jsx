
import { Formik, Form } from "formik";
import { useTranslation } from "react-i18next";
import InputAtom from "../../../atom/codeInput/InputAtom";

const SendMessage = ({ showSkeleton }) => {
  const { t } = useTranslation("contactUs");

  return (
    <div className="w-242 max-sm:h-152 max-sm:w-91 border p-10 flex flex-col gap-4 border-[#E1E1E1] h-117 drop-shadow-2xl rounded-4xl bg-landing-comment-background-cart">
      <div className="flex flex-col gap-3">
        {showSkeleton ? (
          <>
            <span className="w-96 max-sm:w-65 h-6 bg-[#E4E4E4] rounded-sm animate-pulse" />
            <span className="w-96 max-sm:hidden h-3 bg-[#E4E4E4] rounded-sm animate-pulse" />
          </>
        ) : (
          <>
            <h2 className="text-[30px] font-semibold text-text-header">
              {t("sendMessage.title")}
            </h2>

            <p className="text-text-caption max-sm:hidden text-[16px]">
              {t("sendMessage.description")}
            </p>
          </>
        )}
      </div>

      <Formik>
        <Form>
          <div className="flex flex-col gap-5">
            <InputAtom
              className={`w-212 h-58 rounded-xl max-sm:w-71 flex p-3 outline-none border border-[#E1E4E7] ${
                showSkeleton ? "bg-#F4F4F4" : ""
              }`}
            >
              {!showSkeleton && (
                <p className="text-send-message text-[16px]">
                  {t("sendMessage.message")}
                </p>
              )}
            </InputAtom>

            <div className="flex max-sm:flex-col gap-5">
              <InputAtom
                name="name"
                placeholder={
                  showSkeleton ? "" : t("sendMessage.name")
                }
                className={`w-67.5 p-3 h-12.5 placeholder-send-message text-[16px] outline-none border rounded-xl border-[#E1E4E7] ${
                  showSkeleton ? "!bg-[#F4F4F4]" : ""
                }`}
              >
                {showSkeleton && (
                  <span className="inline-block w-12 h-3 rounded-sm bg-news-skeleton animate-pulse" />
                )}
              </InputAtom>

              <InputAtom
                name="email"
                placeholder={
                  showSkeleton ? "" : t("sendMessage.email")
                }
                className={`w-67.5 p-3 h-12.5 placeholder-send-message text-[16px] outline-none border rounded-xl border-[#E1E4E7] ${
                  showSkeleton ? "!bg-[#F4F4F4]" : ""
                }`}
              >
                {showSkeleton && (
                  <span className="inline-block w-24 h-3 rounded-sm bg-news-skeleton animate-pulse" />
                )}
              </InputAtom>

              <InputAtom
                name="website"
                placeholder={
                  showSkeleton ? "" : t("sendMessage.website")
                }
                className={`w-67.5 p-3 h-12.5 placeholder-send-message text-[16px] outline-none border rounded-xl border-[#E1E4E7] ${
                  showSkeleton ? "!bg-[#F4F4F4]" : ""
                }`}
              >
                {showSkeleton && (
                  <span className="inline-block w-20 h-3 rounded-sm bg-news-skeleton animate-pulse" />
                )}
              </InputAtom>
            </div>
          </div>
        </Form>
      </Formik>
    </div>
  );
};

export default SendMessage;
