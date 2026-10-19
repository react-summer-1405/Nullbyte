export default function CategoryButton({ title, icon }) {
  return (
    <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-gray-200 bg-[#F8F8F8] px-3 py-1.5 text-[10px] text-[#333] dark:border-[#414141] dark:bg-[#292929] dark:text-white">
      <img
        src={icon}
        alt=""
        className="size-4 shrink-0 object-contain"
      />

      <span className="whitespace-nowrap">{title}</span>

      <span className="flex size-4 shrink-0 bg-[url('../../../../public/circle-arrow-left-01-round.png')] bg-cover items-center justify-center rounded-full ">
        
      </span>
    </div>
  );
}