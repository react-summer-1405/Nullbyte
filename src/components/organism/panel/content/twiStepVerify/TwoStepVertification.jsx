
import { Form, Formik, ErrorMessage } from "formik";
import InputAtom from "../../../../atom/codeInput/InputAtom";
import * as Yup from "yup";
import CheckBox from "../../../../atom/codeInput/CheckBox";
import Button from "../../../../atom/button/Button";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { twoStepVerify } from "../../../../../core/service/Post";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";

const TwoStepVertification = () => {
  const { t, i18n } = useTranslation("panelContent");
  const direction = i18n.dir(i18n.language);

  const [twoStepAuth, settwoStepAuth] = useState(false);

  const validation = Yup.object({
    recoveryEmail: Yup.string()
      .email(t("content.twoStepVerification.validation.email"))
      .required(t("content.twoStepVerification.validation.required")),
    telegramUsername: Yup.string().required(
      t("content.twoStepVerification.validation.required")
    ),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: twoStepVerify,
  });

  const handleDataSubmit = (values) => {
    mutate(
      { ...values, twoStepAuth },
      {
        onSuccess: (response) => {
          if (response.data.success) {
            toast.success(response.data.message);
          } else {
            toast.error(response.data.message);
          }
        },
        onError: (error) => {
          toast.error(
            error?.response?.data?.message ||
              t("content.twoStepVerification.error")
          );
        },
      }
    );
  };

  return (
    <div dir={direction}>
      <Formik
        validationSchema={validation}
        initialValues={{ recoveryEmail: "", telegramUsername: "" }}
        onSubmit={(values) => {
          handleDataSubmit(values);
        }}
      >
        <Form>
          <div className="flex flex-col p-4 max-[700px]:p-2 gap-5 justify-center items-start mb-10">
            <div className="flex max-[700px]:flex-col gap-15">
              <div className="w-110 max-[700px]:w-90 flex flex-col gap-3">
                <label className="text-text-form text-[16px]">
                  {t("content.twoStepVerification.recoveryEmail")}
                </label>

                <InputAtom
                  name={"recoveryEmail"}
                  placeholder={t("content.twoStepVerification.recoveryEmailPlaceholder")}
                  className={
                    "outline-none rounded-xl text-text-form p-3 placeholder:text-text-caption h-12"
                  }
                />

                <ErrorMessage
                  component={"div"}
                  className="text-danger-neutral p-1"
                  name="recoveryEmail"
                />
              </div>

              <div>
                <div className="w-110 max-[700px]:w-90 flex flex-col gap-3">
                  <label className="text-text-form text-[16px]">
                    {t("content.twoStepVerification.telegramUsername")}
                  </label>

                  <InputAtom
                    name={"telegramUsername"}
                    placeholder={t("content.twoStepVerification.telegramPlaceholder")}
                    className={
                      "outline-none rounded-xl text-text-form p-3 placeholder:text-text-caption h-12"
                    }
                  />

                  <ErrorMessage
                    component={"div"}
                    className="text-danger-neutral p-1"
                    name="telegramUsername"
                  />
                </div>
              </div>
            </div>

            <CheckBox
              setrememberMe={settwoStepAuth}
              rememberMe={twoStepAuth}
              className={"text-text-form relative p-0"}
              text={t("content.twoStepVerification.enable")}
            />

            <Button
              theme={"light_default_primary"}
              type={"submit"}
              disabled={isPending}
              className={
                "bg-primary-default w-50 disabled:cursor-not-allowed text-white rounded-2xl"
              }
            >
              {t("content.twoStepVerification.submit")}
            </Button>
          </div>
        </Form>
      </Formik>
    </div>
  );
};

export default TwoStepVertification;
