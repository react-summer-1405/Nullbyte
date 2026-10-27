export default function CategoryButton({ title, icon }) {
  return (
    <div className="group flex shrink-0 items-center gap-1.5 rounded-full border border-gray-200
     bg-[#F8F8F8] hover:border-[#a0e6f9] border-[1.5px] px-3 py-1.5 text-[10px] cursor-pointer
     text-[#333] dark:border-[#414141] dark:bg-[#292929] dark:text-white">
      <img
        src={icon}
        alt=""
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = "/public/api.png";
        }}
        className="size-4 shrink-0 object-contain"
      />

      <span className="whitespace-nowrap">{title}</span>

      <span
        className="flex size-4 shrink-0 items-center justify-center rounded-full bg-cover
          bg-[url('/circle-arrow-left-01-round.png')]
          group-hover:bg-[url('/circle-arrow-left-02-round.png')]"
      >
      </span>
    </div >
  );
}