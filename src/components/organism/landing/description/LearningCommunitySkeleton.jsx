import Button from "../../../atom/button/Button";

export default function LearningCommunitySkeleton() {
    return (
        <section dir="ltr" className="w-full animate-pulse px-[5%] py-16 lg:py-24">
            <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-[30px] lg:grid-cols-2">

                <div dir="rtl" className="order-2 flex flex-col items-start lg:order-1">
                    <div className="mb-5 h-8 w-[90%] rounded-lg bg-[#E4E4E4] md:h-10" />
                    <div className="mb-2 h-4 w-full rounded-lg bg-[#E4E4E4]" />
                    <div className="mb-7 h-4 w-[75%] rounded-lg bg-[#E4E4E4]" />

                        <div  className="mb-20 flex w-full items-start gap-3">
                            <div className="size-7 shrink-0 rounded-full bg-[#D5D5D5]" />

                            <div className="flex flex-1 flex-col gap-3">
                                <div className="h-4 w-[65%] rounded-lg bg-[#E4E4E4]" />
                                <div className="h-3 w-full rounded-lg bg-[#E4E4E4]" />
                                <div className="h-3 w-[80%] rounded-lg bg-[#E4E4E4]" />
                            </div>
                        </div>

                    <Button
                        theme="light_default_primary"
                        className="!mx-0 !mb-0 mt-2  rounded-4xl   lg:mt-4 px-10 py-4 animate-pulse "
                    >
                        <p className="  w-[100px] h-4 bg-[#E4E4E4] rounded-2xl animate-pulse "> </p>
                    </Button>
                </div>

                <div className="order-1 mx-auto w-full max-w-[420px] lg:order-2 lg:mr-auto">
                    <div className="relative h-[500px] w-full rounded-[28px] bg-[#E4E4E4]">
                        <div className="absolute -bottom-[10px] left-[30px] flex h-[145px] w-[145px] flex-col items-center justify-center rounded-[26px] bg-[#8FE1F2] max-[500px]:left-0">
                            <div className="mb-3 h-8 w-20 rounded-lg bg-[#C8C8C8]" />
                            <div className="h-4 w-24 rounded-lg bg-[#C8C8C8]" />
                            <div className="mt-2 h-4 w-20 rounded-lg bg-[#C8C8C8]" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
