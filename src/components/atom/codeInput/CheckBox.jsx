import Check from "../../../assets/icon/check.png";
import { Link } from "react-router-dom";
const CheckBox = ({ rememberMe, setrememberMe }) => {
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
          <span className="rounded-md w-5 h-5 border border-neutral-stroke p-3 appearance-auto bg-primary-check " />
          {rememberMe && (
            <span className="absolute top-1.5 right-1">
              <img className="w-4 h-3.5" src={Check} />{" "}
            </span>
          )}
        </div>
        <label className="text-[16px] text-text-remember ">
          مرا به خاطر بسپار
        </label>
      </div>
      <Link to={"/forgetpassword"} className="text-[16px]  text-text-neutral">
        فراموشی رمز عبور
      </Link>
    </div>
  );
};

export default CheckBox;
