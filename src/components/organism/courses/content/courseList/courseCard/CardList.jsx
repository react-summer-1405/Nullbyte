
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
  isCompared,
  onCompare,
  compareDisabled,
}) => {
  return (
    <div className="max-w-240 max-sm:hidden rounded-2xl w-[98%] items-center min-h-[360px] animate__animated animate__slideInRight flex justify-center bg-form-background drop-shadow-xl relative pb-14">
      <div className="flex justify-center items-center h-[300px] min-h-50 min-w-37.5 max-w-[400px]">
        <div className="flex justify-center items-center min-h-[300px] min-[1220px]:h-[250px] w-[400px] min-w-[100px] bg-[url('../../../../public/Minimalist-Turquoise-UI-Capsule.png')] bg-contain bg-no-repeat bg-size-[100%_100%]">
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

      <button
        type="button"
        onClick={() => onCompare?.(courseId)}
        disabled={!isCompared && compareDisabled}
        className={`absolute bottom-3 left-4 rounded-lg px-5 py-2 text-sm font-bold transition-colors cursor-pointer ${
  isCompared
    ? "bg-danger-default text-white"
    : "bg-primary-default text-white"
} disabled:opacity-50`}
      >
        {isCompared ? "حذف از مقایسه" : "مقایسه دوره"}
      </button>
    </div>
  );
};

export default CardList;
