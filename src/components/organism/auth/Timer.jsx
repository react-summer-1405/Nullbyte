import { useTimer } from "react-timer-hook";
import Button from "../../atom/button/Button";
import { gmailVerify } from "../../../core/service/Post";
import { useSelector } from "react-redux";
const getExpiry = (seconds) => {
  const t = new Date();
  t.setSeconds(t.getSeconds() + seconds);
  return t;
};

const Timer = () => {
  const { seconds, minutes, isRunning, restart } = useTimer({
    expiryTimestamp: getExpiry(120),
  });
  const gmail = useSelector((state) => state.signUp.gmail);

  const resendCode = async () => {
    const email = { gmail: gmail };
    const response = await gmailVerify(email);
    return response;
  };
  const handleResend = () => {
    restart(getExpiry(120));
    resendCode();
  };
  return (
    <div dir="ltr">
      {isRunning ? (
        <span className=" text-[14px] text-default-text">
          {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
        </span>
      ) : (
        <Button
          className={"text-default-text"}
          type="button"
          onClick={handleResend}
          theme={"default"}
        >
          ارسال مجدد کد
        </Button>
      )}
    </div>
  );
};

export default Timer;
