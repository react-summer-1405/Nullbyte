const Button = ({ children, theme, className, onClick, disabled, type }) => {
  const buttonThemes = {
    light_default_primary:
      "disabled:bg-primary-disabled  disabled:border-primary-disabled  disabled:text-white bg-primary-default text-white focus:bg-primary-focus  focus:border-primary-focus-stroke focus:text-white  hover:bg-primary-hover hover:text-white  ",
    light_default_bordered:
      "disabled:text-primary-disabled disaled:border-primary-disabled focus:text-primary-focus focus:border-primary-focus-stroke   hover:text-outlined-hover  hover:border-outlined-hover  text-primary-default  border-primary-default ",
    light_default_link:
      "disabled:text-primary-disabled disabled:border-primary-disabled focus:text-primary-focus  focusborder-primary-focus  focus:underline text-outlined-default hover:text-outlined-hover  hover:underline",
    light_default_neutral:
      "disabled:text-primary-disabled  disabled:border-primary-disabled  disabled:bg-neutral-focus focus:text-primary-focus  focus:border-primary-focus  focus:bg-neutral-focus hover: text-primary-hover hover:bg-neutral-focus  text-primary-default bg-neutral-focus ",
    light_danger_primary: "bg-danger-default   text-white  ",
    light_danger_bordered:
      "text-danger-default border-[1.5px] border-danger-default    ",
    light_danger_link: "text-danger-default   ",
    light_danger_neutral: " text-white  rounded-[12px] bg-danger-neutral ",
    light_warning_primary: "bg-warning-default   text-white  ",
    light_warning_bordered:
      "text-warning-default border-[1.5px] border-warning-default    ",
    light_warning_link: "text-warning-default   ",
    light_warning_neutral: " text-white  rounded-[12px] bg-warning-neutral ",
    light_success_primary: "bg-success-default   text-white  ",
    light_success_bordered:
      "text-success-default border-[1.5px] border-success-default    ",
    light_success_link: "text-success-default    ",
    light_success_neutral: " text-white  rounded-[12px] bg-success-neutral ",
  };
  return (
    <button
      type={type}
      className={`${buttonThemes[theme]} disabled:cursor-not-allowed cursor-pointer flex justify-center  p-3 gap-3    ${className}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
