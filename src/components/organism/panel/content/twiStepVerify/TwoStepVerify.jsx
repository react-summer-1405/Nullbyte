import ChangePassword from "./ChangePassword";
import TwoStepVertification from "./TwoStepVertification";

const TwoStepVerify = () => {
  return (
    <div className="w-auto h-auto bg-header-background drop-shadow-2xl rounded-2xl  ">
      <ChangePassword />
      <TwoStepVertification />
    </div>
  );
};

export default TwoStepVerify;
