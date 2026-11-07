import ChangePassword from "./ChangePassword";
import TwoStepVertification from "./TwoStepVertification";

const TwoStepVerify = () => {
  return (
    <div className="w-255 h-210 bg-header-background drop-shadow-2xl rounded-2xl  ">
      <ChangePassword />
      <TwoStepVertification />
    </div>
  );
};

export default TwoStepVerify;
