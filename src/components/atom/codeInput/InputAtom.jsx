import { Field } from "formik";
const InputAtom = ({ width, height, radius, type, them }) => {
  const borderColor = {
    Error: "danger-default",
    focus: "primary-default",
    disabled: "neutral-disabled-bg",
  };
  return (
    <Field
      style={{ width: width, height: height }}
      type={type}
      className={`border-2 rounded-[${radius}] border-${borderColor[them]} bg-${borderColor["disabled"]}`}
    ></Field>
  );
};

export default InputAtom;
