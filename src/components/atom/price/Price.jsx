const Price = ({ price }) => {
  return (
    <div className=" mt-4 flex gap-4  ">
      <div className="relative flex max-[600px]:h-[30px] ">
        <div className="relative rounded-4xl bg-danger-neutral-light min-[700px]:text-[15px] min-[600px]:text-[13px] min-[400px]:text-[10px] px-[30px] max-[600px]:pr-[15px]  py-[5%] font-bold text-danger-primary-stroke ">
          <span className="line-through">
            {" "}
            {Math.floor((price * 10) / 9)}تومان
          </span>
        </div>
        <div
          className="rounded-full text-danger-primary-stroke absolute -left-4 -top-1 bg-white border border-[#054F5F] font-bold
              flex justify-center items-center w-[45px]  max-[600px]:w-[35px]  h-[45px] max-[600px]:h-[35px] min-[600px]:text-[18px] min-[400px]:text-[13px]"
        >
          10%
        </div>
      </div>

      <div className=" rounded-4xl bg-success-neutral-light text-base  min-[700px]:text-[15px] min-[600px]:text-[13px] min-[400px]:text-[10px]   px-2 mr-4 py-2 font-bold text-success-primary-strong">
        <span>{price} تومان</span>
      </div>
    </div>
  );
};

export default Price;
