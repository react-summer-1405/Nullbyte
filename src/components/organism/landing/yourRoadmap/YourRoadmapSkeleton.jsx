import SectionHeaderSkeleton from "../SectionHeaderSkeleton";

export default function YourRoadmapSkeleton() {
  return (
    <section className=" pt-5 sm:pt-3 lg:pt-5 pb-10  ">
      <div className="mx-auto mt-10 flex w-full max-w-328 flex-col items-center justify-center  ">
        <div className="w-full max-w-141 px-6">
          <SectionHeaderSkeleton />
        </div>
        <div className="hidden min-[700px]:flex w-[90%] h-[300px] bg-[url('../../../../../public/YourRoadmap2-Skelet.png')] 
          bg-contain bg-no-repeat mt-12  justify-items-center ">
        </div>
        <div className="flex min-[700px]:hidden w-[240px] h-[850px] bg-[url('../../../../../public/YourRoadmap-Skelet.png')] 
          bg-contain bg-no-repeat mt-12  justify-items-center ml-[20px]  ">
        </div>
        <div className="hidden min-[900px]:flex w-full justify-center md:gap-[2%] lg:gap-[7%] items-center ">

          <div className="flex flex-col justify-center items-center w-[170px] gap-[15px]">
            <div className="flex "> 
                <div className="h-4 w-[90%] max-w-96 rounded-lg bg-[#E4E4E4]" />
            </div>
            <p className=" ">
                <div className="h-4 w-[90%] max-w-96 rounded-lg bg-[#E4E4E4]" />
                <div className="h-4 w-[90%] max-w-96 rounded-lg bg-[#E4E4E4]" />                
            </p>
          </div>

          <div className="flex flex-col justify-center items-center w-[170px] gap-[15px]">
            <div className="flex "> 
                <div className="h-4 w-[90%] max-w-96 rounded-lg bg-[#E4E4E4]" />
            </div>
            <p className=" ">
                <div className="h-4 w-[90%] max-w-96 rounded-lg bg-[#E4E4E4]" />
                <div className="h-4 w-[90%] max-w-96 rounded-lg bg-[#E4E4E4]" />                
            </p>
          </div>

          <div className="flex flex-col justify-center items-center w-[170px] gap-[15px]">
            <div className="flex "> 
                <div className="h-4 w-[90%] max-w-96 rounded-lg bg-[#E4E4E4]" />
            </div>
            <p className=" ">
                <div className="h-4 w-[90%] max-w-96 rounded-lg bg-[#E4E4E4]" />
                <div className="h-4 w-[90%] max-w-96 rounded-lg bg-[#E4E4E4]" />                
            </p>
          </div>

          <div className="flex flex-col justify-center items-center w-[170px] gap-[15px]">
            <div className="flex "> 
                <div className="h-4 w-[90%] max-w-96 rounded-lg bg-[#E4E4E4]" />
            </div>
            <p className=" ">
                <div className="h-4 w-[90%] max-w-96 rounded-lg bg-[#E4E4E4]" />
                <div className="h-4 w-[90%] max-w-96 rounded-lg bg-[#E4E4E4]" />                
            </p>
          </div>

          
        </div>
        
        
      </div>
    </section>
  );
}