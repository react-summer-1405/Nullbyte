const FilterHeader = ({ text, open }) => {
  return (
    <div className=" flex items-center w-full p-1 justify-between">
      <p className="text-[16px] text-form-text-timer    ">{text}</p>
      <div className={`${open ? "rotate-180" : ""}`}>
        <svg
          width="25"
          height="25"
          viewBox="0 0 25 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-viewCard-icon"
        >
          <path
            d="M6.0285 9.01144C6.0285 9.01144 10.436 15.0198 12.0171 15.0228C13.5982 15.0258 18.0285 9.03421 18.0285 9.03421"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke="currentColor"
          />
        </svg>
      </div>
    </div>
  );
};

export default FilterHeader;
