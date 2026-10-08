import { Field } from "formik";
import { Fragment } from "react";
const CodeInput = ({ width, height, them }) => {
  const borderColor = {
    Error: "border-danger-default",
    default: "border-primary-default",
  };
  return (
    <div className="flex-col">
      <div className="flex gap-2.5">
        {[1, 2, 3, 4, 5, 6].map((number) => {
          let breake = false;
          if (number === 3) breake = true;
          return (
            <Fragment key={number}>
              <Field
                style={{ width: width, height: height }}
                className={`border-[1.5px] rounded-xl ${borderColor[them]} border-neutral-focus `}
              />
              {breake && (
                <span className="after:content-[''] after:border-2 after:w-2.5 after:relative after:block after:top-4 after:border-neutral-300"></span>
              )}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default CodeInput;
