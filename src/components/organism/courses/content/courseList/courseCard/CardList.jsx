import CardDetail from "./cardDetail/DardDetail";

const CardList = ({
  title,
  describe,
  teacherName,
  price,
  capacity,
  rating,
  onClick,
  courseId,
}) => {
  return (
    <div className="max-w-240 max-sm:hidden   rounded-2xl w-[98%] items-center h-[320px] animate__animated animate__slideInRight flex justify-center bg-form-background drop-shadow-xl ">
      <div className=" flex justify-center  items-center h-[300px]  min-h-50 min-w-37.5  max-w-[400px] ">
        <div className="flex justify-center items-center   min-h-[300px] min-[1220px]:h-[250px]  w-[400px]  min-w-[100px]  bg-[url('../../../../public/Minimalist-Turquoise-UI-Capsule.png')]  bg-contain bg-no-repeat  bg-size-[100%_100%] ">
          <img
            src="../../../../public/react-icon-cart.png"
            className="w-[100px] h-[100px]"
          />
        </div>
      </div>

      <CardDetail
        title={title}
        describe={describe}
        teacherName={teacherName}
        capacity={capacity}
        rating={rating}
        price={price}
        onClick={onClick}
        courseId={courseId}
      />
    </div>
  );
};

export default CardList;
