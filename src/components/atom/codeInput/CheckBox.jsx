import Check from "../../../assets/icon/check.png";
const CheckBox = ({
  id,
  rememberMe,
  setrememberMe,
  text,
  children,
  className,
}) => {
  return (
    <div className="flex w-[clamp(90px,70vw,370px)] my-5 @max-[350px]:w-70 justify-between">
      <div className="flex gap-2">
        <div
          onClick={() => {
            setrememberMe((prev) => !prev);
            console.log(rememberMe);
          }}
          className="relative "
        >
          <span className="rounded-md w-5 h-5 border border-neutral-stroke  appearance-auto bg-primary-check " />
          {rememberMe && (
            <span className="absolute top-1 right-0.5">
              <img className="w-4 h-3.5" src={Check} />{" "}
            </span>
          )}
        </div>
        <label className={`text-[16px] text-text-remember ${className}`}>
          {text}
        </label>
      </div>
      {children}
    </div>
  );
};

export default CheckBox;
