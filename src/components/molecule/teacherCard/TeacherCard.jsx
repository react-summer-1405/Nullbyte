
function TeacherCard() {
  return (
    <div className=" w-20% ">
      <img
        src="../../../../public/images/teacherCardImg.png"
        alt="استاد"
        className="w-full  object-cover"
      />

      <h3 className="mt-5 text-2xl font-bold">
        دکتر بحرالعلوم
      </h3>

      <p className="mt-2 text-lg ">
        طراحی وب سایت
      </p>

      <p className=" text-lg " >
        تعداد دوره ها : 3 دوره
      </p>
    </div>
  );
}

export default TeacherCard;