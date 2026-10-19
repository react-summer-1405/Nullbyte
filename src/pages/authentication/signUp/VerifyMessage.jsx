import Basic from "../../../components/atom/codeInput/Basic";
import SendCode from "../../../components/organism/auth/signup/SendCode";

const VerifyMessage = () => {
  return <Basic Form={<SendCode />} />;
};

export default VerifyMessage;
