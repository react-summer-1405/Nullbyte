const Button = ({ children, theme, className, width, height, radius }) => {
  const buttonThemes = {
    light_default_primary: "bg-primary-default  rounded-[12px] text-white  ",
    light_default_bordered:
      "  border-[1.5px]  text-primary-default  rounded-[12px] border-primary-default ",
    light_default_link: "text-outlined-default",
    light_default_neutral:
      "rounded-[12px] text-primary-default bg-neutral-focus ",
    light_hover_primary: "bg-primary-hover  rounded-[12px] text-white  ",
    light_hover_link: "text-outlined-hover underline-offset-[12px] underline",
    light_hover_bordered:
      "text-outlined-hover border-[1.5px] border-outlined-hover rounded-[12px]",
    light_hover_neutral: "rounded-[12px] text-primary-hover bg-neutral-focus ",
    light_focus_primary:
      "bg-primary-focus border-[3px] border-primary-focus-stroke rounded-[12px] text-white  ",
    light_focus_bordered:
      "text-primary-focus border-[3px] border-primary-focus-stroke rounded-[12px]   ",
    light_focus_link:
      "text-primary-focus border-[3px] border-primary-focus  underline-offset-[12px] underline",
    light_focus_neutral:
      " text-primary-focus border-[3px] border-primary-focus  bg-neutral-focus ",
    light_disabled_primary:
      "bg-primary-disabled  border-primary-disabled  text-white  ",
    light_disabled_bordered:
      "text-primary-disabled border-[1.5px] border-primary-disabled    ",
    light_disabled_link:
      "text-primary-disabled border-[1.5px] border-primary-disabled  ",
    light_disabled_neutral:
      " text-primary-disabled border-[1.5px] border-primary-disabled  bg-neutral-focus ",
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
    dark_default_primary: "bg-primary-default  rounded-[12px] text-white  ",
    dark_default_bordered:
      "  border-[1.5px]  text-primary-default  rounded-[12px] border-primary-default ",
    dark_default_link: "text-outlined-default",
    dark_default_neutral:
      "rounded-[12px] text-primary-default bg-neutral-focus ",
    dark_hover_primary: "bg-primary-hover  rounded-[12px] text-white  ",
    dark_hover_link: "text-outlined-hover underline-offset-[12px] underline",
    dark_hover_bordered:
      "text-outlined-hover border-[1.5px] border-outlined-hover rounded-[12px]",
    dark_hover_neutral: "rounded-[12px] text-primary-hover bg-neutral-focus ",
    dark_focus_primary:
      "bg-primary-focus border-[3px] border-primary-focus-stroke rounded-[12px] text-white  ",
    dark_focus_bordered:
      "text-primary-focus border-[3px] border-primary-focus-stroke rounded-[12px]   ",
    dark_focus_link:
      "text-primary-focus border-[3px] border-primary-focus  underline-offset-[12px] underline",
    dark_focus_neutral:
      " text-primary-focus border-[3px] border-primary-focus  bg-neutral-focus ",
    dark_disabled_primary:
      "bg-primary-disabled  border-primary-disabled  text-white  ",
    dark_disabled_bordered:
      "text-primary-disabled border-[1.5px] border-primary-disabled    ",
    dark_disabled_link:
      "text-primary-disabled border-[1.5px] border-primary-disabled  ",
    dark_disabled_neutral:
      " text-primary-disabled border-[1.5px] border-primary-disabled  bg-neutral-focus ",
    dark_danger_primary: "bg-danger-default   text-white  ",
    dark_danger_bordered:
      "text-danger-default border-[1.5px] border-danger-default    ",
    dark_danger_link: "text-danger-default   ",
    dark_danger_neutral: " text-white  rounded-[12px] bg-danger-neutral ",
    dark_warning_primary: "bg-warning-default   text-white  ",
    dark_warning_bordered:
      "text-warning-default border-[1.5px] border-warning-default    ",
    dark_warning_link: "text-warning-default   ",
    dark_warning_neutral: " text-white  rounded-[12px] bg-warning-neutral ",
    dark_success_primary: "bg-success-default   text-white  ",
    dark_success_bordered:
      "text-success-default border-[1.5px] border-success-default    ",
    dark_success_link: "text-success-default    ",
    dark_success_neutral: " text-white  rounded-[12px] bg-success-neutral ",
  };
  return (
    <button
      style={{ borderRadius: radius, width: width, height: height }}
      className={`${buttonThemes[theme]}  m-10 flex justify-center dark p-3 gap-3    ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
