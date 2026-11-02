import Button from "../../atom/button/Button";
import Course1 from "../../../../public/images/1001Rec.png";

const PanelCard = ({ title, miniDescribe, teacherName, text, imgUrl }) => {
  return (
    <div className="flex justify-between gap-14 items-center">
      {" "}
      <div>
        <img className="w-30 h-17" src={imgUrl ? imgUrl : Course1} />
      </div>
      <p className="w-[118px] h-[30px] text-right  line-clamp-1 text-[20px] text-text-form   ">
        {title}
      </p>
      <p className=" w-[228px] h-6 line-clamp-1  text-[16px] text-text-describe ">
        {miniDescribe}
      </p>
      <p className=" w-[141px] h-6 text-[16px] text-text-form ">
        {teacherName}
      </p>
      <Button
        theme={"default"}
        className={
          "w-[143px] flex justify-center items-center bg-primary-default h-10 rounded-full "
        }
      >
        <p className="text-[16px] text-white font-bold ">{text}</p>{" "}
      </Button>
    </div>
  );
};

export default PanelCard;
