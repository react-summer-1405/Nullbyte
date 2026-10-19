import { useNavigate } from "react-router-dom";
import Logo from "../../../../public/formLogo.png";
const Primary = ({ backButton = false, className, title, subTitle }) => {
  const navigate = useNavigate();
  return (
    <div
      className={`  max-w-125.75 max-h-181.25 flex flex-col justify-center items-center ${className} `}
    >
      {backButton && (
        <button
          onClick={() => {
            navigate("/sendverifymessage");
          }}
        >
          <svg
            width="50"
            height="50"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-default-text absolute top-3 right-4 cursor-pointer"
            aria-hidden="true"
          >
            <path d="M20 12H4" />
            <path d="M15 17s5-3.68 5-5-5-5-5-5" />
          </svg>
        </button>
      )}
      <img
        className=" h-[clamp(70px,60vw,152px) w-[clamp(70px,50vw,146px)]  "
        src={Logo}
      />
      <h1 className="font-bold m-3 text-[clamp(22px,6vw,28px)] text-landing-title-text-heading text-center">
        {title}
      </h1>
      <h2 className=" text-[clamp(12px,2.5vw,16px)] text-text-neutral text-center ">
        {subTitle}
      </h2>
    </div>
  );
};

export default Primary;
