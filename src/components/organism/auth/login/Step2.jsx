import CodeInput from "../../../atom/codeInput/CodeInput";
import Primary from "../Primary";

const Step2 = ({ title }) => {
  return (
    <div
      className="        
        relative   top-10   mx-auto
        flex flex-col items-center justify-center
        gap-8
        w-[clamp(300px,85vw,403px)]
        min-h-[clamp(480px,70vh,725px)]
        px-4 
        shadow-lg
        bg-form-background rounded-3xl  
        
         "
    >
      <Primary
        className={"w-full h-auto relative bottom-6 my-5"}
        title={title}
        subTitle={"رمز یکبار مصرف را وارد کنید"}
      />
      <CodeInput
        them={"default"}
        className={"w-[clamp(35px,4vw,48px)] h-[clamp(35px,4vw,48px)]  "}
      />
    </div>
  );
};

export default Step2;
