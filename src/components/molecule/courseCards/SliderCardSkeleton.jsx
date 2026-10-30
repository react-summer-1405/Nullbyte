import Button from "../../atom/button/Button";

export default function SliderCardSkeleton() {
    return (
        <div className="w-full   h-75 mb-[40px] flex justify-center items-center ">
            <div className=" flex justify-center items-center h-75 min-h-[200px] min-w-[150px]  max-w-[300px]  ">
                <div className="flex justify-center items-center bg-[#E4E4E4] min-h-[200px] min-[1220px]:h-[270px]  w-[300px]  min-w-[100px] 
          bg-cover bg-no-repeat  bg-size-[100%_100%] rounded-[100px] ml-[30px] rounded-2xl"
                >

                </div>

            </div>

            <div className="flex flex-col gap-5 w-[671px] h-[200px] relative  ">
                <div><h3 className=" w-[150px] h-[30px] bg-[#E4E4E4]  rounded-2xl animate-pulse ">  </h3></div>
                <div >
                    <p className="mt-5  w-[400px] h-4 bg-[#E4E4E4] rounded-2xl animate-pulse "> </p>
                    <p className="mt-5  w-[400px] h-4 bg-[#E4E4E4] rounded-2xl animate-pulse "> </p>
                    <p className="mt-5  w-[400px] h-4 bg-[#E4E4E4] rounded-2xl animate-pulse "> </p>
                </div>



                <div className=" mt-4 flex justify-between gap-10 ">
                    <div className="flex gap-10">
                        <div className="relative flex max-[600px]:h-[30px] ">
                            <div className="relative rounded-4xl bg-danger-neutral-light w-[150px] h-[30px] animate-pulse ">
                                <span className="line-through"> </span>
                            </div>
                            <div className="rounded-full text-danger-primary-stroke absolute -left-4 -top-1 bg-white border border-[#054F5F] font-bold
                            flex justify-center items-center w-[40px]  h-[40px] animate-pulse ">
                            </div>
                        </div>
                        <div className=" rounded-4xl bg-success-neutral-light w-[100px] h-[30px] animate-pulse ">
                        </div>
                    </div>
                    <Button
                        theme="light_default_primary"
                        className="!mx-0 !mb-0 mt-2 max-[605px]:hidden absolute left-0  rounded-4xl   lg:mt-4 px-5 py-5 animate-pulse "
                    >
                        <p className="  w-[100px] h-4 bg-[#E4E4E4] rounded-2xl animate-pulse "> </p>
                    </Button>
                </div>





            </div>

        </div>
    );
}
