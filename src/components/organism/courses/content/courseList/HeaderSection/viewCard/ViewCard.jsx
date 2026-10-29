import { useDispatch, useSelector } from "react-redux";
import { setView } from "../../../../../../store/StateManager";

const ViewCard = ({ setpageNumber }) => {
  const dispatch = useDispatch();
  const view = useSelector((state) => state.view.view);

  const handleChangeView = (newView) => {
    dispatch(setView(newView));
    setpageNumber(1);
  };
  return (
    <div className="w-25 h-12 max-sm:hidden   flex  gap-2.5 justify-center items-center rounded-2xl  bg-input-background ">
      <div
        className={` max-sm:hidden w-10 h-10 cursor-pointer  ${view === "grid" ? "bg-viewCard-focus" : "bg-transparent"}   drop-shadow-xl rounded-2xl flex px-1.5 items-center`}
        onClick={() => handleChangeView("grid")}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-viewCard-icon"
        >
          <path
            d="M15.4775 22.5681H20.3866C21.4151 22.5681 21.9293 22.5681 22.2489 22.2486C22.5684 21.9291 22.5684 21.4148 22.5684 20.3863V15.4772C22.5684 14.4487 22.5684 13.9344 22.2489 13.6149C21.9293 13.2954 21.4151 13.2954 20.3866 13.2954L15.4775 13.2954C14.449 13.2954 13.9347 13.2954 13.6152 13.6149C13.2957 13.9344 13.2957 14.4487 13.2957 15.4772L13.2957 20.3863C13.2957 21.4148 13.2957 21.9291 13.6152 22.2486C13.9347 22.5681 14.449 22.5681 15.4775 22.5681Z"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke="currentColor"
          />
          <path
            d="M2.93182 10.0227L7.84091 10.0227C8.86943 10.0227 9.38369 10.0227 9.70321 9.70321C10.0227 9.38369 10.0227 8.86943 10.0227 7.84091L10.0227 2.93182C10.0227 1.9033 10.0227 1.38904 9.70321 1.06952C9.38369 0.75 8.86943 0.75 7.84091 0.75L2.93182 0.75C1.9033 0.75 1.38904 0.75 1.06952 1.06952C0.75 1.38904 0.75 1.9033 0.75 2.93182L0.75 7.84091C0.75 8.86943 0.75 9.38369 1.06952 9.70321C1.38904 10.0227 1.9033 10.0227 2.93182 10.0227Z"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke="CurrentColor"
          />
          <path
            d="M2.93182 22.5681H7.84091C8.86943 22.5681 9.38369 22.5681 9.70321 22.2486C10.0227 21.9291 10.0227 21.4148 10.0227 20.3863L10.0227 15.4772C10.0227 14.4487 10.0227 13.9344 9.70321 13.6149C9.38369 13.2954 8.86943 13.2954 7.84091 13.2954L2.93182 13.2954C1.9033 13.2954 1.38904 13.2954 1.06952 13.6149C0.75 13.9344 0.75 14.4487 0.75 15.4772L0.75 20.3863C0.75 21.4148 0.75 21.9291 1.06952 22.2486C1.38904 22.5681 1.9033 22.5681 2.93182 22.5681Z"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke="currentColor"
          />
          <path
            d="M15.4775 10.0227L20.3866 10.0227C21.4151 10.0227 21.9293 10.0227 22.2489 9.70321C22.5684 9.38369 22.5684 8.86943 22.5684 7.84091V2.93182C22.5684 1.9033 22.5684 1.38904 22.2489 1.06952C21.9293 0.75 21.4151 0.75 20.3866 0.75L15.4775 0.75C14.449 0.75 13.9347 0.75 13.6152 1.06952C13.2957 1.38904 13.2957 1.9033 13.2957 2.93182L13.2957 7.84091C13.2957 8.86943 13.2957 9.38369 13.6152 9.70321C13.9347 10.0227 14.449 10.0227 15.4775 10.0227Z"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke="currentColor"
          />
        </svg>
      </div>
      <div
        className={`w-10 cursor-pointer max-sm:hidden h-10 ${view === "list" ? "bg-viewCard-focus" : "bg-transparent"}  drop-shadow-xl rounded-2xl flex px-2 items-center`}
        onClick={() => handleChangeView("list")}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-viewCard-icon"
        >
          <path
            d="M20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28248 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12C2.5 7.52166 2.5 5.28248 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088Z"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke="currentColor"
          />
          <path d="M21.5 8.5H2.5" stroke-width="1.5" stroke="currentColor" />
          <path d="M21.5 15.5H2.5" stroke-width="1.5" stroke="currentColor" />
        </svg>
      </div>
    </div>
  );
};

export default ViewCard;
