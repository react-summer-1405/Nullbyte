const Member = ({ capacity, showSkeleton = false }) => {
  return (
    <div className="w-15.25 flex  h-8 rounded-xl drop-shadow-xl justify-center text-primary-default bg-header-background items-center flex-row-reverse gap-1.75 ">
      {" "}
      {showSkeleton ? (
        <span className="block w-5 h-3 rounded-sm bg-[#E4E4E4] animate-pulse" />
      ) : (
        capacity
      )}
      <svg
        width="22"
        height="19"
        viewBox="0 0 22 19"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0.75 9.25C0.75 5.24306 0.750001 3.23959 1.92157 1.9948C3.09315 0.749999 4.97876 0.749999 8.75 0.749999L12.75 0.75C16.5212 0.75 18.4069 0.75 19.5784 1.9948C20.75 3.23959 20.75 5.24306 20.75 9.25C20.75 13.2569 20.75 15.2604 19.5784 16.5052C18.4069 17.75 16.5212 17.75 12.75 17.75L8.75 17.75C4.97876 17.75 3.09315 17.75 1.92157 16.5052C0.75 15.2604 0.749999 13.2569 0.75 9.25Z"
          stroke-width="1.5"
          stroke-linejoin="round"
          stroke="#3DCAE8"
        />
        <path
          d="M3.75 12.7501C5.35865 10.6128 9.10391 10.4961 10.75 12.7501M8.99902 7.50024C8.99902 8.46674 8.21552 9.25024 7.24902 9.25024C6.28253 9.25024 5.49902 8.46674 5.49902 7.50024C5.49902 6.53375 6.28253 5.75024 7.24902 5.75024C8.21552 5.75024 8.99902 6.53375 8.99902 7.50024Z"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke="#3DCAE8"
        />
        <path
          d="M13.75 6.75L17.75 6.75"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke="#3DCAE8"
        />
        <path
          d="M13.75 10.75H15.75"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke="#3DCAE8"
        />
      </svg>
    </div>
  );
};

export default Member;
