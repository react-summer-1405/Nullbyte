import { Outlet } from "react-router-dom";
import SidePanel from "../../components/organism/panel/sidePanel/SidePanel";
import PanelHeader from "../../components/organism/panel/header/PanelHeader";
import MobilePanelNav from "../../components/organism/panel/sidePanel/MobilePanelNav";
import { useUserInfo } from "../../core/hooks/useUserInfo";

const PanelLayout = () => {
  const { data } = useUserInfo();
  const info = data ?? [];
  console.log("User Info:", info);

  return (
    <div className="bg-panel-profile-background min-h-dvh">
      <div className="flex justify-center gap-5 p-2">
        <div className="w-[350px] relative sideMenu max-[500px]:hidden">
          <SidePanel />
        </div>

        <div className="w-full flex items-center flex-col gap-6 pb-24 min-[501px]:pb-0">
          <PanelHeader userName={info.fName} phoneNumber={info.phoneNumber} userLastName={info.lName} />

          <div className="flex w-full flex-col">
            <Outlet />
          </div>
        </div>
      </div>

      <div className="min-[501px]:hidden">
        <MobilePanelNav />
      </div>
    </div>
  );
};

export default PanelLayout;
