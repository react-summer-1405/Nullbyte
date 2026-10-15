
function LastedNewsCard({
  title,
  description,
  image,
  views,
  lessons,
}) {
  return (
    <div
      className="relative h-[491px] w-[315px]
        min-[1000px]:h-[420px]
        min-[1000px]:w-[270px]
        bg-cover bg-center
        rounded-3xl overflow-hidden shadow-2xl
        flex flex-col justify-end items-start p-5 text-white
        min-[1050px]:hover:w-[440px]
        min-[1000px]:hover:w-[400px]
        hover:w-[450px]
        transition-all duration-1000 ease-in-out"
      style={{ backgroundImage: `url(${image})` }}
    >
        <div
        className="absolute inset-0"
        style={{background:"linear-gradient(180deg, rgba(200, 197, 187, 0) 42%, rgba(65, 65, 65, 0.75) 74%, #202020 100%)",}}
        />

      <div className="z-10 flex w-full flex-col gap-[20px] z-10">
        <h3 className="font-bold min-[1024px]:text-[24px] min-[850px]:text-[18px]">
          {title}
        </h3>

        <p className="w-auto font-bold min-[1024px]:text-[16px] min-[850px]:text-[14px]">
          {description}
        </p>

        <div className="flex w-full gap-[31px]">
          <div className="flex items-center gap-[10px] font-bold">
            <img src="/user.svg" alt="" className="h-[20px] w-[18px]" />
            <p>{views} بازدید</p>
            </div>
            

          <div className="flex items-center gap-[10px] font-bold">
            <img src="/user.svg" alt="" className="h-[20px] w-[18px]" />
            <p>{lessons} بازدید</p>
            </div>
            
        </div>
      </div>
    </div>
  );
}

export default LastedNewsCard;