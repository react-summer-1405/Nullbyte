const HeroImage = ({ src, className }) => {
  return (
    <div className={`rounded-[35px] overflow-hidden ${className}`}>
      <img
        src={src}
        className= "w-full  h-full object-cover"
      />
    </div>
  );
};

export default HeroImage;