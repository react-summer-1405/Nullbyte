import Banner from "../../../assets/images/Banner.png";
const Basic = ({ Form }) => {
  return (
    <div className="flex dark flex-col items-center relative h-200 bg-landing-background justify-center ">
      <div>
        <img
          className="absolute  right-0 top-60 z-500 max-sm:h-70 max-sm:top-50 "
          src={Banner}
        />
      </div>
      {Form}
    </div>
  );
};

export default Basic;
