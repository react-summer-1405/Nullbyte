import Button from "../../atom/button/Button";
import Course1 from "../../../../public/images/1001Rec.png";

const getDescriptionText = (description) => {
  if (!description) return "";

  try {
    const parsed = JSON.parse(description);

    if (parsed.blocks) {
      return parsed.blocks
        .map((block) => {
          if (block.type === "paragraph") {
            return block.data.text;
          }

          if (block.type === "header") {
            return block.data.text;
          }

          if (block.type === "list") {
            return block.data.items.join(" ");
          }

          return "";
        })
        .filter(Boolean)
        .join(" ");
    }

    return description;
  } catch {
    return description;
  }
};
const PanelCard = ({
  title,
  miniDescribe,
  teacherName,
  text,
  isButton = true,
  customButton,
}) => {
  return (
    <div className="w-[90%] flex  gap-2 items-center  ">
      {" "}
      <div className="w-full flex justify-start gap-5 items-center  ">
        <div className="w-[100px]  h-[100px] shrink-0 ">
          <img className="w-[100%] h-[100%]" src={Course1} />
        </div>
        <div className="flex max-[500px]:flex-col items-start gap-3 max-[500px]:w-[150px] w-full shrink-0">
          <p className=" w-full  text-right  line-clamp-2 max-[500px]:line-clamp-1 text-[20px] max-[500px]:text-[12px] font-bold  text-text-form  ">
            {title}
          </p>
          <p className="  w-full over   line-clamp-3 max-[500px]:line-clamp-2  text-[16px] max-[500px]:text-[11px] text-text-describe ">
            {getDescriptionText(miniDescribe)}
          </p>
          <p className="  w-120 line-clamp-1  text-right ml-30     text-[18px] max-[500px]:text-[12px] font-bold  text-text-form ">
            {teacherName}
          </p>
        </div>
      </div>
      {isButton ? (
        <Button
          theme={"light_primary"}
          className={
            "w-[143px]    flex justify-center items-center bg-primary-default h-10 rounded-full  max-[500px]:hidden "
          }
        >
          <p className="text-[16px] text-white font-bold ">{text}</p>{" "}
        </Button>
      ) : (
        customButton
      )}
    </div>
  );
};

export default PanelCard;
