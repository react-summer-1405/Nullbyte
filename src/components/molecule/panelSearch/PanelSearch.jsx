import { Formik, Form } from "formik";
import InputAtom from "../../atom/codeInput/InputAtom";
const PanelSearch = ({ onChange }) => {
  return (
    <div className="w-full flex flex-col gap-3 ">
      <label className="flex   gap-3 ">
        <div>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-viewCard-icon"
          >
            <path
              d="M5.69922 17.8L0.749219 22.75"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke="currentColor"
            />
            <path
              d="M2.95 10.65C2.95 5.18238 7.38238 0.75 12.85 0.75C18.3176 0.75 22.75 5.18238 22.75 10.65C22.75 16.1176 18.3176 20.55 12.85 20.55C7.38238 20.55 2.95 16.1176 2.95 10.65Z"
              stroke-width="1.5"
              stroke-linejoin="round"
              stroke="currentColor"
            />
          </svg>
        </div>
        <p className=" text-text-form text-[16px]">جستجو دوره</p>
      </label>
      <div className="w-full h-10">
        <Formik>
          <Form>
            <InputAtom
              isOnchange={true}
              onChange={(e) => {
                onChange();
                console.log("raw onChange arg:", e);
              }}
              placeholder={"جستجو کنید"}
              className={
                " outline-0  placeholder-form-text-timer p-3 w-full h-10 rounded-2xl "
              }
            />
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default PanelSearch;
