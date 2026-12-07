
import { Form, Formik } from "formik";
import InputAtom from "../../../../../atom/codeInput/InputAtom";
import { useTranslation } from "react-i18next";

const SearchBar = ({ setText, text }) => {
  const { t } = useTranslation("courseFilters");

  return (
    <div className=" ">
      <Formik>
        <Form>
          <InputAtom
            placeholder={t("searchPlaceholder")}
            className={
              "w-74 px-2 rounded-xl h-10 outline-none placeholder-form-text-timer "
            }
            onChange={(text) => {
              setText(text.target.value);
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-filter-icon"
            >
              <path
                d="M1.44704 5.69296C2.52293 6.97128 4.49334 9.24513 7.25829 11.3123C7.51095 11.5012 7.67676 11.8099 7.70475 12.1516C8.01623 15.9571 8.30159 18.5568 8.45309 19.8365C8.53256 20.5077 9.27673 21.024 9.89001 20.5904C10.9202 19.8618 12.8447 19.0452 13.099 17.688C13.2565 16.8473 13.5096 15.1855 13.7841 12.1516C13.8148 11.813 13.98 11.5079 14.2306 11.3206C17.0012 9.25079 18.9756 6.97291 20.0529 5.69297C20.386 5.29727 20.4951 5.00768 20.5607 4.49756C20.7854 2.75089 20.8978 1.87756 20.3856 1.31378C19.8734 0.75 18.9677 0.75 17.1563 0.75H4.34369C2.53227 0.75 1.62655 0.75 1.11439 1.31378C0.602232 1.87756 0.714572 2.75089 0.939252 4.49756C1.00487 5.00766 1.11399 5.29725 1.44704 5.69296Z"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke="currentColor"
              />
            </svg>
          </InputAtom>
        </Form>
      </Formik>
    </div>
  );
};

export default SearchBar;
