
export default function TopCoursesCardSkeleton() {
  return (
     <div className=" relative group  transition-all duration-1000 flex flex-col justify-start items-center w-[355px] h-[351px]  ">
 
       <div className="absolute flex flex-col justify-center items-center w-[60px] h-[60px] 
           bg-[url('../../../../public/star-off.svg')] bg-cover -top-7 left-0 -rotate-30 gap-2
           transition-transform duration-1000 group-hover:rotate-0
           ">
         <p className="w-[40px] h-[5px] bg-[#cdcdcd]  rounded-[16px]  "></p>
         <p className="w-[40px] h-[5px] bg-[#cdcdcd]  rounded-[16px]  "></p>
       </div>
 
       <div
         className=" w-[320px] h-[180px] bg-cover bg-center bg-[#cdcdcd]  
           rounded-3xl overflow-hidden shadow-2xl
           flex flex-col justify-end items-start p-5
           transition-all duration-1000 ease-in-out"
 
       >
 
       </div>
       <div className="absolute top-25 flex flex-col gap-[14px] p-[12px]
        pb-[16px] pt-[16px] w-[280px] h-[170px] bg-[#f7f6f6] rounded-[16px] "
        >
 
         <div className="flex flex-col gap-[20px] w-full p-[5px] ">
           <div className="flex w-full h-[32px] justify-between ">
             <p className="w-[100px] h-[20px] bg-[#cdcdcd]  rounded-[16px]  "></p>
 
             <div className="flex justify-center w-[105px] h-[10px]
                bg-warning-neutral rounded-[8px] rounded-t-none ">
             </div>
           </div>
 
           <div className="flex justify-between w-full h-[32px] ">
             <div className="flex w-[50px] items-center h-[32px] scale-[0.6] origin-right">
               <img src="/public/star.png" className="w-2 h-2"/>
               <img src="/public/star.png" className="w-2 h-2"/>
               <img src="/public/star.png" className="w-2 h-2"/>
               <img src="/public/star.png" className="w-2 h-2"/>
               <img src="/public/star.png" className="w-2 h-2"/>
             </div>
             <div className="flex  items-center bg-[#0cbde2] w-[110px] h-[32px] gap-[6px] p-[4px] rounded-[8px] ">
               <img className="w-[24px] h-[24px]" src="../../../../public/teaching.svg" />
               <p className="w-[80px] h-[20px] bg-[#cdcdcd]  rounded-[16px]  "></p>
             </div>
           </div>
 
         </div>
 
         <div className="flex justify-between w-full h-[32px]  ">
           <div className="flex  items-center justify-center bg-neutral-courses 
           w-[60px] h-[32px] gap-[6px] p-[4px] pl-[8px] pr-[8px] rounded-[8px] " >
           </div>
           <div className="relative flex justify-end items-center gap-[12px] w-auto h-[32px]  ">
             <p className="w-[80px] h-[20px] bg-[#cdcdcd]  rounded-[16px]  "></p>
             <p className="w-[80px] h-[20px] bg-[#cdcdcd]  rounded-[16px]  "></p>
             <span className="absolute right-0 top-1/2 h-[1px] w-[70px] rotate-[-12deg] bg-price-courses"></span>
           </div>
         </div>
       </div>
 
     </div>
  );
}