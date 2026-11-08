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
                      h-auto  px-[3vw] pt-[2vw] gap-8"
            >
              <div className="flex flex-col  gap-10  w-[65%] min-[1500px]:w-[70%] max-[400px]:w-[100%] ">
                <AboutCourse courseId={courseId} />
                <CourseDescription courseId={courseId}  />
                <div className="hidden min-[900px]:block">
                  <Comments />
                </div>
              </div>
              <div className="  w-[35%] min-[1500px]:w-[30%] max-[400px]:w-[100%]">
                <SideBar courseId={courseId}  />
              </div>
            </div>
            <div className="block min-[900px]:hidden">
              <Comments />
            </div>
            <div className="mt-10  ">
              <SimilarCourses />
            </div>
    </div>
  );
}
