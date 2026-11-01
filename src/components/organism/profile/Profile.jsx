import { useState } from "react";

export default function Profile() {

  
  const profileData = {
    fullName: "امیر محمد",
    role: "دانشجو",
    phone: "09373808890",
    email: "Example@gmail.com",
    image: "/images/Profile(2).png",
    about:
      "من امیر محمد هستم. به برنامه نویسی و یادگیری تکنولوژی علاقه دارم و همیشه سعی می‌کنم چیزهای جدید یاد بگیرم.",
  };

  const [activeTab, setActiveTab] = useState("اطلاعات شخصی");

  const tabs = [
    "اطلاعات شخصی",
    "عکس پروفایل",
    "آدرس سکونت",
    "لینک‌ها",
  ];

  return (
    <section className="w-full px-4 py-6">
      <div className="mx-auto w-full max-w-[1300px]">


        <div className="relative mb-6">
          <div className="h-[200px] w-full rounded-[20px] bg-primary-default" />

          <div className="absolute -bottom-12 right-8 flex h-[120px] w-[120px] items-center justify-center rounded-full 
            border-[7px] border-panel-profile-background bg-panel-profile-background">
            <img
              src={profileData.image}
              alt="تصویر پروفایل"
              className="h-full w-full rounded-full object-cover"
            />
          </div>
        </div>


        <div  className="mt-13 flex flex-col gap-6 md:flex-row md:items-center md:justify-between ">

          <div className=" flex flex-col items-start  ">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-text">
                {profileData.fullName}
              </h2>                
              <span className="text-sm text-form-text-caption">
                ( {profileData.role} )
              </span>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-5 text-xs text-form-text-caption ">
              <span>{profileData.phone}</span>  
              <span>{profileData.email}</span>
              
            </div>
          </div>

          <div dir="rtl" className="order-2 max-w-[330px] md:order-1 p-5 ">
            <h3 className="mb-3 text-sm text-form-text-caption">
              درباره من
            </h3>

            <p className="text-sm leading-7 text-text ">
              {profileData.about}
            </p>
          </div>


          
        </div>


        <div dir="rtl" className="mt-8 flex justify-start items-center gap-2 
        rounded-[20px] bg-neutral-disabled-bg p-3 shadow-card ">

          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-300 ${
                activeTab === tab
                  ? "bg-[#0cbde2] text-white"
                  : "text-form-text-caption hover:bg-light-gray"
              }`}
            >
              {tab}
            </button>
          ))}

        </div>


        <div className="mt-6 rounded-[20px] bg-form-background p-6 shadow-card">
          <h3 className="mb-4 text-lg font-bold text-text">
            {activeTab}
          </h3>

          {activeTab === "اطلاعات شخصی" && (
            <p className="text-sm text-form-text-caption">
              اطلاعات شخصی کاربر در این قسمت نمایش داده می‌شود.
            </p>
          )}

          {activeTab === "عکس پروفایل" && (
            <p className="text-sm text-form-text-caption">
              بخش تغییر تصویر پروفایل
            </p>
          )}

          {activeTab === "آدرس سکونت" && (
            <p className="text-sm text-form-text-caption">
              اطلاعات آدرس کاربر در این قسمت قرار می‌گیرد.
            </p>
          )}

          {activeTab === "لینک‌ها" && (
            <p className="text-sm text-form-text-caption">
              لینک‌های شبکه‌های اجتماعی کاربر
            </p>
          )}
        </div>

      </div>
    </section>
  );
}