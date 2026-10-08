import logo  from "../../../assets/images/logo.svg";

const Logo = () => {
  return (
    <a
      href="/"
      aria-label="آکادمی کدنویسی بحر"
    >
    <img
        src={logo}
        alt="آکادمی کدنویسی بحر"
        className="w-235px h-44px"
    />    


    
    </a>
  );
};

export default Logo;