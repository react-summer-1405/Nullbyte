import Button from "../../../../atom/button/Button";
import PanelSearch from "../../../../molecule/panelSearch/PanelSearch";
const data = [1];
const UserCourses = () => {
  return (
    <div>
      <div>
        <h1 className="text-[32px] font-bold  ">دوره های من</h1>
      </div>
      <div className="w-[1070px] h-[690px] flex flex-col gap-7 p-5 bg-header-background drop-shadow-2xl rounded-2xl ">
        <div>
          <PanelSearch />
        </div>
        {data.length === 0 ? (
          <p>برای شما دوره ای یافت نشد</p>
        ) : (
          <div>
            <div className="w-[1030px] h-[70px]  ">
              <div>
                <img />
              </div>
              <p>name</p>
              <p>describe</p>
              <p>teacherName</p>
              <Button
                theme={"default"}
                className={"w-[143px] h-10 rounded-full "}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserCourses;
