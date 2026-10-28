import Layout1 from "../../../assets/images/errorLayout.png";
import Error404 from "../../../assets/images/404.png";
import Button from "../../atom/button/Button";
import Left from "../../../assets/icon/left.png";
const Error = () => {
  return (
    <div className="bg-landing-background flex justify-center relative top-20 h-199.5 ">
      <div className="h-[clamp(780px,90vh,1000px)] ">
        <img className="w-full h-full" src={Layout1} />
      </div>
      <div className="absolute top-10  flex gap-6 flex-col justify-center items-center   ">
        <img src={Error404} />
        <p className="font-semibold text-text-form  text-[22px] ">
          مشکلی پیش آمده
        </p>
        <Button
          theme={"light_default_primary"}
          className={
            "rounded-xl w-55 h-12 items-center flex gap-3  font-light   "
          }
          onClick={() => {
            console.log("first");
          }}
        >
          <p className="w-37.25 h-6 text-[16px] text-default-light">
            بازگشت به صفحه قبلی
          </p>
          <img className="w-5.5 h-6 " src={Left} />
        </Button>
      </div>
    </div>
  );
};

export default Error;
