import Button from "../../../atom/button/Button";

const Skeleton = () => {
  return (
    <div>
      <div className="w-330 h-24 border items-center justify-between flex bg-header-background ">
        <div className="flex gap-2 flex-row">
          <div className="w-[42px] h-[40px] bg-[#E4E4E4] " />
          <div className="w-[189px] h-[38px] bg-[#E4E4E4] " />
        </div>
        <div className="w-[377px] flex gap-5  items-center h-6 ">
          <div className="w-17.5 h-3 rounded-lg bg-[#E4E4E4]" />
          <div className="w-[49px]  h-3 bg-[#E4E4E4] rounded-lg " />
          <div className=" w-[43px] h-3 bg-[#E4E4E4] rounded-lg " />
          <div className=" w-[91px] h-3 bg-[#E4E4E4] rounded-lg " />
          <div className="w-[69px] h-3 bg-[#E4E4E4] rounded-lg  " />
        </div>
        <Button className={"p-3 rounded-lg "} theme={"light_default_primary"}>
          <div className="w-[123px] rounded-lg bg-[#E4E4E4] h-4 " />
        </Button>
      </div>
      <div className="flex w-[1223px] flex-row-reverse justify-between">
        <div className=" w-[597px] h-[462px] bg-[#E4E4E4] " />

        <div className="flex items-center justify-center flex-col gap-5">
          <div className=" w-[538px] h-15 bg-[#E4E4E4] " />
          <div className="flex  flex-col gap-2">
            <div className=" w-[564px] h-3 bg-[#E4E4E4] " />
            <div className=" w-[564px] h-3 bg-[#E4E4E4] " />
            <div className=" w-[564px] h-3 bg-[#E4E4E4] " />
          </div>
        </div>
      </div>
      <div className="content"></div>
      <div className="footer"></div>
    </div>
  );
};

export default Skeleton;
