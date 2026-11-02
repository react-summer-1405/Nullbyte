const Logo = ({ url, them, className, onClick }) => {
  const LogoUrl = {
    formLogo: "../../../public/formLogo.png",
    headerLogo: "../../../public/headerLogo.png",
    defaultLogo: "../../../public/Logo.png",
  };
  const LogoThem = {
    formLogo: "w-[187px] h-[209px]",
    headerLogo: "w-[235px] h-[44px] ",
    LogoForPhone: "w-[42px] h-[40px] ",
  };
  return (
    <img
      onClick={onClick}
      src={`${LogoUrl[url]}`}
      className={`${LogoThem[them]} ${className}`}
    ></img>
  );
};

export default Logo;
