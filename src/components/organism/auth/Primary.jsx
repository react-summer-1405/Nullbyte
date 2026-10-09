import Logo from "../../../../public/formLogo.png";
const Primary = ({ className, title, subTitle }) => {
  return (
    <div
      className={`border-[1.5px]  max-w-125.75 max-h-181.25 flex flex-col justify-center items-center ${className} `}
    >
      <img className="max-w-46.75 h-48 w-44 max-h-52.25 " src={Logo} />
      <h1 className="font-bold text-[32px] text-landing-title-text-heading text-center">
        {title}
      </h1>
      <h2 className="text-[20px] text-text-neutral text-center ">{subTitle}</h2>
    </div>
  );
};

export default Primary;
