import Button from "../../../atom/button/Button";

export default function HeroSectionSkeleton() {
    return (
        <section className="w-full bg-background-default py-20 sm:py-22 lg:py-24 animate-pulse">
            <div className="flex w-full flex-col items-center px-4 sm:px-4 lg:px-0">

                <div className="flex w-full flex-col items-center gap-4">
                    <div className="h-12 w-[85%] max-w-[550px] rounded-2xl bg-[#E4E4E4] sm:h-14 lg:h-16" />
                    <div className="h-10 w-[70%] max-w-[450px] rounded-2xl bg-[#E4E4E4] sm:h-12" />

                    <div className="mt-2 flex w-full max-w-[600px] flex-col items-center gap-3">
                        <div className="h-4 w-[95%] rounded-lg bg-[#E4E4E4]" />
                        <div className="h-4 w-[80%] rounded-lg bg-[#E4E4E4]" />
                    </div>

                    <Button
                        theme="light_default_primary"
                        className="!mx-0 !mb-0 mt-2  rounded-4xl   lg:mt-4 px-5 py-5 animate-pulse "
                    >
                        <p className="  w-[100px] h-4 bg-[#E4E4E4] rounded-2xl animate-pulse "> </p>
                    </Button>
                </div>

                <div className="mx-auto mt-8 grid w-full max-w-[1400px] grid-cols-1 items-end justify-items-center gap-x-6 gap-y-8 px-4 sm:px-6 lg:px-8 min-[700px]:grid-cols-2 min-[900px]:grid-cols-3 min-[1024px]:grid-cols-5">
                    <div className="hidden h-[339px] w-[200px] rounded-3xl bg-[#E4E4E4] min-[1024px]:block" />

                    <div  className="order-first flex h-[200px] w-full max-w-[200px] flex-col items-center justify-center rounded-3xl bg-[#8FE1F2] min-[700px]:order-none">
                        <div className="h-9 w-28 rounded-lg bg-[#D5D5D5]" />
                        <div className="mt-5 h-4 w-36 rounded-lg bg-[#D5D5D5]" />
                        <div className="mt-2 h-4 w-28 rounded-lg bg-[#D5D5D5]" />
                    </div>

                    <div className="hidden h-[175px] w-full max-w-[250px] rounded-3xl bg-[#E4E4E4] min-[904px]:block" />

                    <div className="flex h-[200px] w-full max-w-[200px] flex-col items-center justify-center rounded-3xl bg-[#E4E4E4]">
                        <div className="h-9 w-20 rounded-lg bg-[#D5D5D5]" />
                        <div className="mt-5 h-4 w-36 rounded-lg bg-[#D5D5D5]" />
                        <div className="mt-2 h-4 w-28 rounded-lg bg-[#D5D5D5]" />
                    </div>

                    <div className="hidden h-[339px] w-[200px] rounded-3xl bg-[#E4E4E4] min-[1024px]:block" />
                </div>
            </div>
        </section>
    );
}
