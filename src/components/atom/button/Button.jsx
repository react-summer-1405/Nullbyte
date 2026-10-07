const Button = ({ children, theme, className }) => {
  const buttonThemes = {
    outline: "text-primary-default",
    radius: "text-outlined-default",
  };
  return (
    <button className={`${buttonThemes[theme]} ${className}`}>
      {children}
    </button>
  );
};

export default Button;
