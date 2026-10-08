import { Form, Formik } from "formik";
import CodeInput from "./CodeInput";
import InputAtom from "./InputAtom";
const InputOrganism = ({
  label,
  isLabel = false,
  inputCode = false,
  input = false,
}) => {
  return (
    <Formik>
      <Form>
        <div
          dir="rtl"
          className="flex-col dark justify-center border-2 w-80 h-50  m-10"
        >
          {isLabel && (
            <label className="font-IranYekan text-[16px] ">{label}</label>
          )}
          {inputCode && <CodeInput width={"36px"} height={"36px"} />}
          {input && (
            <InputAtom
              width={"295px"}
              height={"40px"}
              radius={"12px"}
              them={"disabled"}
            />
          )}
        </div>
      </Form>
    </Formik>
  );
};

export default InputOrganism;
