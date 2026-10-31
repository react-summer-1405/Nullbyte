import Groupe from "../../../../../public/images/Group 11310.png";
import GroupeSkeleton from "../../../../../public/images/GroupeSkeleton.png";

const SubSection = ({ showSkeleton }) => {
  return (
    <div className="flex w-[clamp(600px,93vw,1282px)]  justify-center max-sm:flex-col gap-8 items-center">
      <div className="max-sm:w-89">
        <img src={showSkeleton ? GroupeSkeleton : Groupe} />
      </div>

      <div className="flex flex-col  gap-6 ">
        {showSkeleton ? (
          <span className="w-[clamp(200px,40vw,600px)] h-6 bg-news-skeleton rounded-sm animate-pulse" />
        ) : (
          <h1 className="text-text-header text-[32px] font-bold max-sm:text-[24px] ">
            اکادمی بحر همیشه در کنار شما
          </h1>
        )}

        <p
          className={`w-[clamp(500px,65vw,1282px)] max-sm:w-76
    text-[20px] leading-[28px]
    ${
      showSkeleton
        ? "text-transparent animate-pulse rounded-sm"
        : "text-text-caption"
    }`}
          style={
            showSkeleton
              ? {
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, #E4E4E4 0px, #E4E4E4 16px, transparent 16px, transparent 28px)",
                }
              : undefined
          }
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
