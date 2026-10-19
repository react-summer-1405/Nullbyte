const HeroInfo = ({ children, className }) => {
  return (
    <div
      className={`flex h-50 w-45 
        rounded-4xl text-center items-center justify-center flex-col ${className}`}
    >
      {children}
    </div>
  );
};

export default HeroInfo;
