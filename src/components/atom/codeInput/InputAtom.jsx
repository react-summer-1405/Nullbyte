import { Field } from "formik";

const InputAtom = ({
  className,
  name,
  placeholder,
  children,
  type,
  them,
  onChange,
  isOnchange,
}) => {
  const borderColor = {
    Error: "outline-danger-default text-danger-default",

    default:
      "outline text-input-text focus:outline-primary-default disabled:bg-neutral-disabled-bg ",
  };
  return (
    <div className="relative z-1000 w-full flex">
      {children && (
        <span className="absolute right-2 top-3  z-1000">{children}</span>
      )}
      <Field
        name={name}
        type={type}
        {...(isOnchange && { onChange })}
        placeholder={placeholder}
        className={` ${className} bg-input-background leading-0 min-w-0 w-full  text[20px]  ${children ? "pr-10 w-5 h-5" : ""} ${borderColor[them]} `}
      ></Field>
    </div>
  );
};

export default InputAtom;
