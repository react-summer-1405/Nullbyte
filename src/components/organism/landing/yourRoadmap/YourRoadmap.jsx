import SectionHeader from "../SectionHeader";

export default function YourRoadmap() {
  return (
    <section className=" pt-5 sm:pt-3 lg:pt-5 pb-10  ">
      <div className="mx-auto mt-10 flex w-full max-w-328 flex-col items-center justify-center  ">
        <div className="mx-auto w-full max-w-141  px-6 ">
          <SectionHeader
            title=" نقشه راه شما"
            description="ما اینجا هستیم تا بشما کمک کنیم راه خود را پیدا کنید"
            img={true}
          ></SectionHeader>
        </div>
        <div className="hidden min-[700px]:flex w-[90%] h-[300px] bg-[url('../../../../../public/YourRoadmap2.png')] 
          bg-contain bg-no-repeat mt-12  justify-items-center ">
        </div>
        <div className="flex min-[700px]:hidden w-[240px] h-[850px] bg-[url('../../../../../public/YourRoadmap2.svg')] 
          bg-contain bg-no-repeat mt-12  justify-items-center ml-[20px]  ">
        </div>
        <div className="hidden min-[900px]:flex w-full justify-center md:gap-[2%] lg:gap-[7%] items-center ">

          <div className="flex flex-col justify-center items-center w-[170px] gap-[15px]">
            <div className="flex "> 
              <p className="font-bold text-sm sm:text-base md:text-2xl lg:text-3xl  text-[#0FF29C]">A</p> 
              <p className="font-bold text-sm sm:text-base md:text-2xl lg:text-3xl  text-[#21DCFF]">M</p> 
              <p className="font-bold text-sm sm:text-base md:text-2xl lg:text-3xl  text-[#BD6AFF]">G</p> 
              <p className="font-bold text-sm sm:text-base md:text-2xl lg:text-3xl  text-[#FF8776]">I</p> 
              <p className="font-bold text-sm sm:text-base md:text-2xl lg:text-3xl  text-[#FF5D26]">F</p> 
            </div>
            <p className=" text-center font-400 text-[12px] text-[#909090]">برای شروع باید از زبان های مارکاپ استفاده کرد و بعد وارده استایل دهی شد</p>
          </div>

          <div className="flex flex-col justify-center items-center w-[170px]  gap-[15px]">
            <div className="flex "> 
              <p className="font-bold text-sm sm:text-base md:text-2xl lg:text-3xl  text-[#70F3F6]">REACT JS</p>  
            </div>
            <p className=" text-center font-400 text-[12px] text-[#909090]">برای شروع باید از زبان های مارکاپ استفاده کرد و بعد وارده استایل دهی شد</p>
          </div>

          <div className="flex flex-col justify-center items-center w-[170px] gap-[15px]">
            <div className="flex "> 
              <p className="font-bold text-sm sm:text-base md:text-2xl lg:text-3xl  text-[#51534F]">SCRIPT</p> 
              <p className="font-bold text-sm sm:text-base md:text-2xl lg:text-3xl  text-[#FFFF00]">JAVA</p>  
            </div>
            <p className="w-[100%] text-center font-400 text-[12px] text-[#909090]">برای شروع باید از زبان های مارکاپ استفاده کرد و بعد وارده استایل دهی شد</p>
          </div>

          <div className="flex flex-col justify-center items-center w-[170px]  gap-[15px]">
            <div className="flex "> 
              <p className="font-bold text-sm sm:text-base md:text-2xl lg:text-3xl  text-[#2289DD]">CSS</p> 
              <p className="font-bold text-sm sm:text-base md:text-2xl lg:text-3xl  text-[#101010]">&</p> 
              <p className="font-bold text-sm sm:text-base md:text-2xl lg:text-3xl  text-[#FF733A]">HTML</p>  
            </div>
            <p className="w-[100%] text-center font-400 text-[12px] text-[#909090]">برای شروع باید از زبان های مارکاپ استفاده کرد و بعد وارده استایل دهی شد</p>
          </div>

          
        </div>
        
        
      </div>
    </section>
  );
}