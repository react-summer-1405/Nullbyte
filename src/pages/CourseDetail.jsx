import SideBar from "../components/organism/courseDetail/sideBar/SideBar";
import AboutCourse from "../components/organism/courseDetail/aboutCourse/AboutCourse";
import CourseDescription from "../components/organism/courseDetail/courseDescription/CourseDescription";
import SimilarCourses from "../components/organism/courseDetail/similarCourses/SimilarCourses";
import Comments from "../components/organism/courseDetail/comments/Comments";
import { useParams } from "react-router-dom";

export default function CourseDetail() {
  const { courseId } = useParams();
  return (
    <div>
      <div
        className="flex flex-col min-[800px]:flex-row justify-between  mt-5
               w-full h-auto  px-[3vw] pt-[2vw] gap-8"
      >
        <div className="flex flex-col w-[100%] gap-10">
          <AboutCourse courseId={courseId} />
          <CourseDescription courseId={courseId} />
        </div>
        <SideBar courseId={courseId}  />
      </div>
      <div className="px-[3vw] pt-[2vw] mt-10 ">
      <Comments />
      </div>
      <div className="mt-10 mb-50"> 
      <SimilarCourses/>
      </div>
    </div>
  );
}
