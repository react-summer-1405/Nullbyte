import Banner from "../../../assets/images/Banner.png";
const Basic = ({ Form }) => {
  return (
    <div className="flex  flex-col items-center relative h-full bg-landing-background justify-center ">
      <div>
        <img
          className="absolute  right-0 top-60 z-500 max-sm:h-100 w-full max-sm:top-50 "
          src={Banner}
        />
      </div>
      {Form}
    </div>
  );
};

export default Basic;
