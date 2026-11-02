import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setRowsOfPage } from "../../../components/store/courses/CoursesStateManagment";
export default function CategoryButton({ title, icon, technologyId }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleClick = () => {
    dispatch(
      setRowsOfPage({
        key: "ListTech",
        value: technologyId,
      }),
    );

    dispatch(
      setRowsOfPage({
        key: "PageNumber",
        value: 1,
      }),
    );

    navigate("/courses");
  };

  return (
    <div
      onClick={handleClick}
      className="group flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full
      border border-gray-200 border-[1.5px] bg-[#F8F8F8] px-3 py-1.5
      text-[10px] text-[#333] hover:border-[#a0e6f9]
      dark:border-[#414141] dark:bg-[#292929] dark:text-white"
    >
      <img
        src={icon}
        alt=""
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = "/api.png";
        }}
        className="size-4 shrink-0 object-contain"
      />

      <span className="whitespace-nowrap">{title}</span>

      <span
        className="flex size-4 shrink-0 items-center justify-center rounded-full
        bg-cover bg-[url('/circle-arrow-left-01-round.png')]
        group-hover:bg-[url('/circle-arrow-left-02-round.png')]"
      />
    </div>
  );
}