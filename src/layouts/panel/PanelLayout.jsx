import { Outlet } from "react-router-dom";
import SidePanel from "../../components/organism/panel/sidePanel/SidePanel";
import PanelHeader from "../../components/organism/panel/header/PanelHeader";
import { useUserInfo } from "../../core/hooks/useUserInfo";

const PanelLayout = () => {
  const { data } = useUserInfo();
  const info = data ?? [];
  console.log(info);
  return (
    <div className="flex gap-6 justify-center items-center bg-footer-background">
      <div className="sideMenu">
        <SidePanel />
      </div>
      <div className="flex items-center py-6   flex-col gap-6  ">
        <PanelHeader userName={info.fName} userEmail={info.userName} />
        <div className="flex  flex-col">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default PanelLayout;
