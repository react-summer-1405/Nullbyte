
import { Form, Formik } from "formik";
import InputAtom from "../../../../../../atom/codeInput/InputAtom";
import { useTranslation } from "react-i18next";

const CourseSearch = ({ onChange }) => {
  const { t } = useTranslation("courseSearch");

  return (
    <div className="w-full">
      <Formik initialValues={{ values: null }}>
        <Form>
          <div className="w-full">
            <InputAtom
              onChange={(text) => onChange(text.target.value)}
              name={"values"}
              placeholder={t("placeholder")}
              className={
                "h-12 px-5 rounded-xl flex flex-row gap-10 outline-none text-form-text-timer placeholder-form-text-timer text-[16px] "
              }
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5.25 16.25L0.75 20.75"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke="#909090"
                />
                <path
                  d="M2.75 9.75C2.75 4.77944 6.77944 0.75 11.75 0.75C16.7206 0.75 20.75 4.77944 20.75 9.75C20.75 14.7206 16.7206 18.75 11.75 18.75C6.77944 18.75 2.75 14.7206 2.75 9.75Z"
                  stroke-width="1.5"
                  stroke-linejoin="round"
                  stroke="#909090"
                />
              </svg>
              <p></p>
            </InputAtom>
          </div>
        </Form>
      </Formik>
    </div>
  );
};

export default CourseSearch;
