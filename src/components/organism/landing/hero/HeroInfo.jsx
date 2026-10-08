const HeroInfo = ({ children, className }) => {
  return (
    <div
      className={`flex h-65 w-60 rounded-4
        xl text-center items-center justify-center flex-col ${className}`}
    >
      {children}
    </div>
  );
};

export default HeroInfo;
