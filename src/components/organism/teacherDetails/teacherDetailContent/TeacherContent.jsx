import CardDefault from "../../courses/content/courseList/courseCard/CardDefault";
const TeacherContent = ({ courses, teacherName }) => {
  return (
    <div className="flex flex-col gap-9 items-center">
      <div>
        <h2 className="text-[32px] font-bold text-text-form ">
          دوره های استاد
        </h2>
        <div>
          <svg
            width="178"
            height="28"
            viewBox="0 0 178 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M177.176 9.29354C180.791 -5.8275 47.2656 -1.17185 1.72956 16.4031C-0.71557 16.9804 -0.0777136 19.3983 2.50916 18.8209C65.5509 6.94801 110.024 5.54056 150.847 6.94801C210.31 9.29354 77.4222 16.1866 69.449 22.8991C67.9915 24.1261 67.181 27.7349 72.3902 27.2297C123.065 18.9654 174.631 19.9398 177.176 9.29354Z"
              fill="#0CBDE2"
              stroke-width="0.39057"
              stroke="#0CBDE2"
            />
          </svg>
        </div>
      </div>
      <div className="flex flex-row justify-center flex-wrap gap-7.5">
        {courses.map((value) => {
          return (
            <CardDefault
              courseId={value.courseId}
              title={value.title}
              teacherName={teacherName}
              describe={value.miniDescribe}
              capacity={"50"}
              costPrice={"5000000"}
              rating={4}
            />
          );
        })}
      </div>
    </div>
  );
};

export default TeacherContent;
