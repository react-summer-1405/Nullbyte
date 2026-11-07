import { REGEXP_ONLY_DIGITS } from "input-otp";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "../codeInput/OtpInput.jsx";
import Button from "../button/Button.jsx";
import { useMutation } from "@tanstack/react-query";
import { verifyCode } from "../../../core/service/Post.js";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Timer from "../../organism/auth/Timer.jsx";
import { useSelector } from "react-redux";

const VerifyCode = () => {
  return useMutation({
    mutationFn: verifyCode,
  });
};
const CodeInput = () => {
  const [verifyCode, setverifyCode] = useState("");
  const navigate = useNavigate();
  const { mutate, isPending, isError } = VerifyCode();

  const gmail = useSelector((state) => state.signUp.gmail);
  const handleDataSubmit = (values) => {
    const code = Object.values(values).join("");
    mutate(
      { verifyCode: code, gmail: gmail },
      {
        onSuccess: (response) => {
          if (response.data.success == true) {
            toast.success(response.data.message);
            navigate("/register");
          } else {
            toast.error(response.data.message);
          }
        },
        onError: (error) => {
          toast.error(error.response.data.message);
          setverifyCode("");
        },
      },
    );
  };
  return (
    <div className="flex flex-col justify-center items-center gap-10 ">
      <div dir="ltr">
        <InputOTP
          onChange={(value) => {
            setverifyCode(value);
          }}
          name="verifyCode"
          maxLength={6}
          value={verifyCode}
          aria-invalid={isError}
          onComplete={handleDataSubmit}
          disabled={isPending}
          pattern={REGEXP_ONLY_DIGITS}
        >
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </div>
      <Timer />
      <Button
        theme={"light_default_primary"}
        className={`
              w-[clamp(280px,70vw,371px)] h-12.75
              text-[16px]
              font-bold
              rounded-xl
              
            `}
        type={"submit"}
        onClick={handleDataSubmit}
        disabled={isPending}
      >
        تائید رمز یکبارمصرف
      </Button>
    </div>
  );
};

export default CodeInput;
