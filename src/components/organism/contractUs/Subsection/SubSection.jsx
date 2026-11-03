import Groupe from "../../../../../public/images/Group 11310.png";
import GroupeSkeleton from "../../../../../public/images/GroupeSkeleton.png";

const SubSection = () => {
  return (
    <div className="flex w-[clamp(600px,93vw,1282px)]  justify-center max-sm:flex-col gap-8 items-center">
      <div className="max-sm:w-89">
        <img src={Groupe} />
      </div>

      <div className="flex flex-col  gap-6 ">
          <h1 className="text-text-header text-[32px] font-bold max-sm:text-[24px] ">
            اکادمی بحر همیشه در کنار شما
          </h1>
      

        <p
          className="w-[clamp(500px,65vw,1282px)] max-sm:w-76
    text-[20px] leading-[28px]  text-text-caption"
        >
          آشنایی با پشته ای تکنولوژیک از زبان های کدنویسی با نگاهی عمل محور برای
          تحریک ذهنیت خلاق در طول فرآیند آموزشآشنایی با پشته ای تکنولوژیک از
          زبان های کدنویسی با نگاهی عمل محور برای تحریک ذهنیت خلاق در طول فرآیند
          آموزشآشنایی با پشته ای تکنولوژیک از زبان های کدنویسی با نگاهی عمل محور
          برای تحریک ذهنیت خلاق در طول فرآیند آموزشآشنایی با پشته ای تکنولوژیک
          از زبان های کدنویسی با نگاهی عمل محور برای تحریک ذهنیت خلاق در طول
          فرآیند آموزش=
        </p>
      </div>
    </div>
  );
};

export default SubSection;
