
import Check from "../../../assets/icon/check.png";

const CheckBox = ({
  rememberMe,
  setrememberMe,
  text,
  children,
  className = "",
  gapClass = "gap-2",
  fullWidth = false,
}) => {
  return (
    <div
      className={`flex justify-between ${
        fullWidth
          ? "w-full"
          : "w-[clamp(90px,70vw,370px)] @max-[350px]:w-70"
      }`}
    >
      <div className={`flex min-w-0 items-center gap-3`}>
        <div
          onClick={() => setrememberMe((prev) => !prev)}
          className="relative shrink-0 cursor-pointer"
        >
          <span className="inline-block h-5 w-5 rounded-md border border-neutral-stroke bg-primary-check" />

          {rememberMe && (
            <span className="absolute top-1 right-0.5">
              <img className="h-3.5 w-4" src={Check} alt="" />
            </span>
          )}
        </div>

        <label className={`text-[16px] leading-5 text-text-remember ${className}`}>
  {text}
</label>
      </div>

      {children}
    </div>
  );
};

export default CheckBox;
