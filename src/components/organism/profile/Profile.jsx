import { useEffect, useState } from "react";
import useProfile from "../../../core/hooks/useProfile";
import useUpdateProfile from "../../../core/hooks/useUpdateProfile";
import useUploadProfileImage from "../../../core/hooks/useUploadProfileImage";
import useSelectProfileImage from "../../../core/hooks/useSelectProfileImage";
import useDeleteProfileImage from "../../../core/hooks/useDeleteProfileImage";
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

  const handleSubmit = (event) => {
    event.preventDefault();

  const tabs = ["اطلاعات شخصی", "عکس پروفایل", "آدرس سکونت", "لینک‌ها"];

  return (
    <section className="w-[1070px] h-[1325px] ">
      <div className="mx-auto w-full max-w-[1300px]">
        <div className="relative mb-6">
          <div className="h-[200px] w-full rounded-[20px] bg-primary-default" />

          <div
            className="absolute -bottom-12 right-8 flex h-[120px] w-[120px] items-center justify-center rounded-full 
            border-[7px] border-panel-profile-background bg-panel-profile-background"
          >
            <img
              src={profileData.image}
              alt="تصویر پروفایل"
              className="h-full w-full rounded-full object-cover"
            />
          </div>
        </div>

        <div className="mt-13 flex flex-col gap-6 md:flex-row md:items-center md:justify-between ">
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

          <div dir="rtl" className="order-2 max-w-[330px] md:order-1 p-5 ">
            <h3 className="mb-3 text-sm text-form-text-caption">درباره من</h3>

            <p className="text-sm leading-7 text-text ">{profileData.about}</p>
          </div>
        </div>

        <div
          dir="rtl"
          className="mt-8 flex justify-start items-center gap-2 
        rounded-[20px] bg-neutral-disabled-bg p-3 shadow-card "
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                if (!showSkeleton) setActiveTab(tab);
              }}
              disabled={showSkeleton}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-300 ${
                activeTab === tab
                  ? "bg-primary-default text-white"
                  : "text-form-text-caption hover:bg-light-gray"
              }`}
            >
              {showSkeleton ? (
                <span
                  className={`block h-3 rounded-md animate-pulse ${
                    activeTab === tab ? "w-20 bg-white/80" : "w-16 bg-[#E4E4E4]"
                  }`}
                />
              ) : (
                tab
              )}
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-[20px] bg-form-background p-6 shadow-card">
          <h3 className="mb-4 text-lg font-bold text-text">{activeTab}</h3>

                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    className="stroke-primary-default"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray={`${
                      (showSkeleton
                        ? 0
                        : (data?.profileCompletionPercentage ?? 0)) * 2.639
                    } 264`}
                  />
                </svg>

                {showSkeleton ? (
                  <span className="h-5 w-10 rounded-md bg-[#E4E4E4] animate-pulse" />
                ) : (
                  <span className="text-xl font-bold text-primary-default">
                    {data?.profileCompletionPercentage ?? 0}%
                  </span>
                )}
              </div>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            dir="rtl"
            className="order-2 w-full max-w-[800px] rounded-[20px] bg-form-background p-5 shadow-card md:order-none md:p-6"
          >
            <h3 className="mb-6 text-lg font-bold text-text">
              {showSkeleton ? (
                <span className="block h-5 w-32 rounded-md bg-[#E4E4E4] animate-pulse" />
              ) : (
                activeTab
              )}
            </h3>

            {activeTab === "اطلاعات شخصی" && (
              <div className="grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2">
                <div>
                  <label className={labelClass}>نام</label>
                  <input
                    name="fName"
                    value={formData.fName}
                    onChange={handleChange}
                    placeholder="نام خود را وارد کنید"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>نام خانوادگی</label>
                  <input
                    name="lName"
                    value={formData.lName}
                    onChange={handleChange}
                    placeholder="نام خانوادگی خود را وارد کنید"
                    className={inputClass}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>درباره من</label>
                  <textarea
                    name="userAbout"
                    value={formData.userAbout}
                    onChange={handleChange}
                    placeholder="یک متن درباره خود وارد کنید"
                    rows="1"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>شماره همراه</label>
                  <input
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="شماره همراه خود را وارد کنید"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>کد ملی</label>
                  <input
                    name="nationalCode"
                    value={formData.nationalCode}
                    onChange={handleChange}
                    placeholder="کد ملی خود را وارد کنید"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>ایمیل</label>
                  <input
                    type="email"
                    name="gmail"
                    value={formData.gmail}
                    onChange={handleChange}
                    placeholder="ایمیل خود را وارد کنید"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>تاریخ تولد</label>
                  <input
                    type="date"
                    name="birthDay"
                    value={formData.birthDay}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div className="flex items-center gap-5">
                  {showSkeleton ? (
                    <>
                      <span className="h-4 w-16 rounded-md bg-[#E4E4E4] animate-pulse" />
                      <span className="h-4 w-12 rounded-md bg-[#E4E4E4] animate-pulse" />
                      <span className="h-4 w-12 rounded-md bg-[#E4E4E4] animate-pulse" />
                    </>
                  ) : (
                    <>
                      <span className="text-sm text-text">جنسیت</span>

                      <label className="flex items-center gap-2 text-sm text-text">
                        <input
                          type="radio"
                          name="gender"
                          value="false"
                          checked={formData.gender === "false"}
                          onChange={handleChange}
                          className="accent-primary-default"
                        />
                        زن
                      </label>

                      <label className="flex items-center gap-2 text-sm text-text">
                        <input
                          type="radio"
                          name="gender"
                          value="true"
                          checked={formData.gender === "true"}
                          onChange={handleChange}
                          className="accent-primary-default"
                        />
                        مرد
                      </label>
                    </>
                  )}
                </div>
              </div>
            )}

            {activeTab === "عکس پروفایل" && (
              <div>
                {showSkeleton ? (
                  <span className="mb-5 block h-4 w-48 rounded-md bg-[#E4E4E4] animate-pulse" />
                ) : (
                  <p className="mb-5 text-sm text-form-text-caption">
                    تصویر موردنظر خود را انتخاب کنید
                  </p>
                )}

                {uploadProfileImage.isPending && (
                  <p className="mb-4 text-sm text-form-text-caption">
                    در حال آپلود تصویر...
                  </p>
                )}

                {uploadProfileImage.isError && (
                  <p className="mb-4 text-sm text-red-500">
                    آپلود تصویر با خطا مواجه شد.
                  </p>
                )}

                {uploadProfileImage.isSuccess && (
                  <p className="mb-4 text-sm text-green-600">
                    تصویر با موفقیت آپلود شد.
                  </p>
                )}

                <div
                  dir="ltr"
                  className="flex flex-wrap justify-end items-center gap-3"
                >
                  <label className="flex h-36 w-36 shrink-0 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-primary-default bg-default-light transition hover:bg-light-gray">
                    {showSkeleton ? (
                      <div className="flex flex-col items-center gap-3">
                        <span className="h-7 w-7 rounded-md bg-[#E4E4E4] animate-pulse" />
                        <span className="h-4 w-24 rounded-md bg-[#E4E4E4] animate-pulse" />
                      </div>
                    ) : (
                      <>
                        <span className="mb-2 text-xl text-primary-default">
                          +
                        </span>
                        <span className="text-center text-xs font-bold text-text">
                          اضافه کردن عکس
                        </span>
                      </>
                    )}

                    <input
                      type="file"
                      accept="image/*"
                      disabled={showSkeleton}
                      className="hidden"
                      onChange={(event) => {
                        const file = event.target.files[0];

                        if (file) {
                          uploadProfileImage.mutate(file);
                        }

                        event.target.value = "";
                      }}
                    />
                  </label>

                  {showSkeleton ? (
                    <>
                      <div className="h-36 w-36 shrink-0 rounded-xl bg-[#E4E4E4] animate-pulse" />
                      <div className="h-36 w-36 shrink-0 rounded-xl bg-[#E4E4E4] animate-pulse" />
                      <div className="h-36 w-36 shrink-0 rounded-xl bg-[#E4E4E4] animate-pulse" />
                    </>
                  ) : (
                    (data?.userPicture?.length
                      ? data.userPicture
                      : data?.userImage || []
                    ).map((image) => {
                      const imageId =
                        image.id || image.imageId || image.ImageId;

                      const imageAddress =
                        image.puctureAddress ||
                        image.pictureAddress ||
                        image.imageAddress ||
                        image.url ||
                        image.currentPictureAddress;

                      const isSelected =
                        imageAddress === profileData.currentPictureAddress;

                      return (
                        <div
                          key={imageId}
                          className={`relative h-36 w-36 shrink-0 overflow-hidden rounded-xl border-2 bg-default-light transition ${
                            isSelected
                              ? "border-primary-default"
                              : "border-gray-300"
                          }`}
                        >
                          <img
                            src={imageAddress}
                            alt="تصویر پروفایل"
                            className="h-full w-full object-cover"
                          />

                          <div className="absolute bottom-1 left-1 flex items-center gap-1 bg-white rounded-full">
                            <button
                              type="button"
                              onClick={() => selectProfileImage.mutate(imageId)}
                              disabled={
                                !imageId ||
                                selectProfileImage.isPending ||
                                isSelected
                              }
                              title="انتخاب تصویر"
                              className={`flex h-5 w-5 items-center justify-center rounded-full text-xs transition bg-cover ${
                                isSelected
                                  ? "bg-[url('/images/Frame238.png')]"
                                  : "bg-[url('/images/Frame238(1).png')]"
                              } disabled:cursor-default`}
                            ></button>

                            <button
                              type="button"
                              onClick={() => {
                                console.log("Image ID:", imageId);
                                deleteProfileImage.mutate(imageId);
                              }}
                              className="h-5 w-5 shrink-0 bg-[url('/images/Frame239.png')] bg-cover bg-center disabled:cursor-not-allowed"
                            ></button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {selectProfileImage.isPending && (
                  <p className="mt-4 text-sm text-form-text-caption">
                    در حال انتخاب تصویر...
                  </p>
                )}

                {selectProfileImage.isError && (
                  <p className="mt-4 text-sm text-red-500">
                    انتخاب تصویر با خطا مواجه شد.
                  </p>
                )}

                {selectProfileImage.isSuccess && (
                  <p className="mt-4 text-sm text-green-600">
                    تصویر پروفایل با موفقیت تغییر کرد.
                  </p>
                )}
              </div>
            )}

            {activeTab === "آدرس سکونت" && (
              <div>
                <label className={labelClass}>آدرس محل سکونت</label>

                <textarea
                  name="homeAdderess"
                  value={formData.homeAdderess}
                  onChange={handleChange}
                  placeholder="آدرس خود را وارد کنید"
                  rows="3"
                  className={inputClass}
                  disabled={showSkeleton}
                />
              </div>
            )}

            {activeTab === "لینک‌ها" && (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className={labelClass}>لینک لینکدین</label>

                  <input
                    name="linkdinProfile"
                    value={formData.linkdinProfile}
                    onChange={handleChange}
                    placeholder="لینک لینکدین"
                    disabled={showSkeleton}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>لینک تلگرام</label>

                  <input
                    name="telegramLink"
                    value={formData.telegramLink}
                    onChange={handleChange}
                    placeholder="لینک تلگرام"
                    disabled={showSkeleton}
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {updateProfile.isSuccess && (
              <p className="mt-5 text-sm text-green-600">
                اطلاعات با موفقیت ثبت شد.
              </p>
            )}

            {updateProfile.isError && (
              <p className="mt-5 text-sm text-red-500">
                ثبت اطلاعات با خطا مواجه شد.
              </p>
            )}

            <button
              type="submit"
              disabled={showSkeleton || !data || updateProfile.isPending}
              className="mt-6 rounded-xl bg-primary-default px-8 py-3 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {showSkeleton ? (
                <span className="block h-4 w-24 rounded-md bg-[#E4E4E4] animate-pulse" />
              ) : updateProfile.isPending ? (
                "در حال ثبت..."
              ) : (
                "اعمال تغییرات"
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
