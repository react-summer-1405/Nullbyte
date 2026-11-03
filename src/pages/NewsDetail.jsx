import SideBar from "../components/organism/newsDetails/sideBar/SideBar";
import AboutNews from "../components/organism/newsDetails/aboutNews/AboutNews";
import NewsDescription from "../components/organism/newsDetails/newsDescription/NewsDescription";
import SimilarNews from "../components/organism/newsDetails/similarNews/SimilarNews";
import Comments from "../components/organism/newsDetails/comments/Comments";
import { useParams } from "react-router-dom";

export default function NewsDetail() {
  const { newsId } = useParams();
  return (
    <div>
      <div
        className="flex flex-col min-[800px]:flex-row justify-center  mt-5  
                h-auto  px-[3vw] pt-[2vw] gap-8"
      >
        <div className="flex flex-col  gap-10">
          <AboutNews newsId={newsId} />
          <NewsDescription newsId={newsId} />
          <div className="hidden min-[900px]:block">
            <Comments />
          </div>
        </div>
        <SideBar newsId={newsId} />
      </div>
      <div className="block min-[900px]:hidden">
        <Comments />
      </div>
      <div className="mt-10 mb-50">
        <SimilarNews />
      </div>
    </div>
  );
}
