import { Field } from "formik";

const InputAtom = ({ className, name, placeholder, children, type, them }) => {
  const borderColor = {
    Error: "outline-danger-default text-danger-default",

    default:
      "outline text-input-text focus:outline-primary-default disabled:bg-neutral-disabled-bg ",
  };
  return (
    <div className="relative flex">
      {children && <span className="absolute top-3 right-2">{children}</span>}
      <Field
        name={name}
        type={type}
        placeholder={placeholder}
        className={` ${className} bg-input-background  ${children ? "pr-10 w-5 h-5" : ""} ${borderColor[them]} `}
      ></Field>
    </div>
  );
};

export default InputAtom;
