import { useEffect, useState } from "react";
import useProfile from "../../../core/hooks/useProfile";
import useUpdateProfile from "../../../core/hooks/useUpdateProfile";
import useUploadProfileImage from "../../../core/hooks/useUploadProfileImage";
import useSelectProfileImage from "../../../core/hooks/useSelectProfileImage";
import useDeleteProfileImage from "../../../core/hooks/useDeleteProfileImage";
export default function Profile() {
  const [activeTab, setActiveTab] = useState("اطلاعات شخصی");

  const { data, isLoading, isFetching, isError } = useProfile();
  const showSkeleton = isLoading || isFetching;
  const updateProfile = useUpdateProfile();
  const uploadProfileImage = useUploadProfileImage();
  const selectProfileImage = useSelectProfileImage();
  const deleteProfileImage = useDeleteProfileImage();
  const [formData, setFormData] = useState({
    fName: "",
    lName: "",
    userName: "",
    gmail: "",
    phoneNumber: "",
    nationalCode: "",
    gender: "",
    birthDay: "",
    userAbout: "",
    homeAdderess: "",
    linkdinProfile: "",
    telegramLink: "",
    currentPictureAddress: "",
  });

  const [profileData, setProfileData] = useState({
    fName: "",
    lName: "",
    phoneNumber: "",
    gmail: "",
    userAbout: "",
    currentPictureAddress: "",
  });

  useEffect(() => {
    if (data) {
      console.log("Profile images:", data.userPicture, data.userImage);

      setFormData({
        fName: data.fName || "",
        lName: data.lName || "",
        userName: data.userName || "",
        gmail: data.gmail || "",
        phoneNumber: data.phoneNumber || "",
        nationalCode: data.nationalCode || "",
        gender:
          data.gender === true ? "true" : data.gender === false ? "false" : "",
        birthDay: data.birthDay ? data.birthDay.slice(0, 10) : "",
        userAbout: data.userAbout || "",
        homeAdderess: data.homeAdderess || "",
        linkdinProfile: data.linkdinProfile || "",
        telegramLink: data.telegramLink || "",
        currentPictureAddress: data.currentPictureAddress || "",
      });

      setProfileData({
        fName: data.fName || "",
        lName: data.lName || "",
        phoneNumber: data.phoneNumber || "",
        gmail: data.gmail || "",
        userAbout: data.userAbout || "",
        currentPictureAddress: data.currentPictureAddress || "",
      });
    }
  }, [data]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const userData = {
      id: data?.id,
      ...formData,
      gender: formData.gender === "" ? null : formData.gender === "true",
      birthDay: formData.birthDay
        ? new Date(formData.birthDay).toISOString()
        : null,
    };

    updateProfile.mutate(userData);
  };

  const tabs = ["اطلاعات شخصی", "عکس پروفایل", "آدرس سکونت", "لینک‌ها"];

  const profileImage =
    profileData.currentPictureAddress || "/images/Profile(2).png";

  const inputClass = `w-full rounded-xl px-4 py-3 text-sm text-text outline-none transition focus:ring-1 focus:ring-primary-default ${
    showSkeleton
      ? "bg-[#E4E4E4] animate-pulse text-transparent placeholder:text-transparent pointer-events-none"
      : "bg-input-background"
  }`;

  const labelClass = `mb-2 block text-sm ${
    showSkeleton
      ? "text-transparent bg-[#E4E4E4] animate-pulse rounded-md w-fit"
      : "text-text"
  }`;

  return (
    <section className="w-full px-4 py-6">
      <div className="mx-auto w-full max-w-[1300px]">
        <div className="relative mb-6">
          <div className="h-[200px] w-full rounded-[20px] bg-primary-default" />

          <div className="absolute -bottom-12 right-8 flex h-[120px] w-[120px] items-center justify-center rounded-full border-[7px] border-panel-profile-background bg-panel-profile-background">
            {showSkeleton ? (
              <div className="h-full w-full rounded-full bg-[#E4E4E4] animate-pulse" />
            ) : (
              <img
                src={profileImage}
                alt="تصویر پروفایل"
                className="h-full w-full rounded-full object-cover"
              />
            )}
          </div>
        </div>

        <div className="mt-[52px] flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-3">
              {showSkeleton ? (
                <>
                  <span className="h-7 w-40 rounded-md bg-[#E4E4E4] animate-pulse" />
                  <span className="h-4 w-16 rounded-md bg-[#E4E4E4] animate-pulse" />
                </>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-text">
                    {`${profileData.fName} ${profileData.lName}`.trim() ||
                      "نام کاربر"}
                  </h2>

                  <span className="text-sm text-form-text-caption">
                    ( دانشجو )
                  </span>
                </>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-5 text-[16px] text-form-text-caption">
              <div className="flex gap-2 items-center">
                <img
                  src="/public/images/smart-phone-01-stroke-rounded 2 (1).png"
                  className="h-[20px] w-[20px]"
                  alt=""
                />

                {showSkeleton ? (
                  <span className="h-4 w-28 rounded-md bg-[#E4E4E4] animate-pulse" />
                ) : (
                  <span>{profileData.phoneNumber || "ثبت نشده"}</span>
                )}
              </div>

              <div className="flex gap-2 items-center">
                <img
                  src="/public/images/mail-02-stroke-rounded 1 (1).png"
                  className="h-[20px] w-[20px]"
                  alt=""
                />

                {showSkeleton ? (
                  <span className="h-4 w-44 rounded-md bg-[#E4E4E4] animate-pulse" />
                ) : (
                  <span>{profileData.gmail || "ثبت نشده"}</span>
                )}
              </div>
            </div>
          </div>

          <div dir="rtl" className="ml-10 w-[300px] max-w-[330px] p-5">
            {showSkeleton ? (
              <>
                <span className="mb-3 block h-4 w-20 rounded-md bg-[#E4E4E4] animate-pulse" />

                <div className="flex flex-col gap-2">
                  <span className="h-4 w-full rounded-md bg-[#E4E4E4] animate-pulse" />
                  <span className="h-4 w-full rounded-md bg-[#E4E4E4] animate-pulse" />
                  <span className="h-4 w-[75%] rounded-md bg-[#E4E4E4] animate-pulse" />
                </div>
              </>
            ) : (
              <>
                <h3 className="mb-3 text-sm text-form-text-caption">
                  درباره من
                </h3>

                <p className="text-sm leading-7 text-text">
                  {profileData.userAbout || "هنوز توضیحاتی ثبت نشده است."}
                </p>
              </>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2 rounded-[20px] bg-neutral-disabled-bg p-3 shadow-card">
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

        <div
          dir="ltr"
          className="mt-6 flex flex-col items-center justify-end gap-5 p-5 md:flex-row md:items-start"
        >
          {activeTab === "اطلاعات شخصی" && (
            <div className="order-1 flex h-[200px] w-[200px] flex-col items-center justify-center rounded-[20px] bg-default-light shadow-card md:order-none">
              <h3 className="mb-4 text-sm font-bold text-text">
                {showSkeleton ? (
                  <span className="block h-4 w-28 rounded-md bg-[#E4E4E4] animate-pulse" />
                ) : (
                  "پروفایل تکمیل شده"
                )}
              </h3>

              <div className="relative flex h-[90px] w-[90px] items-center justify-center">
                <svg
                  className="absolute h-full w-full -rotate-90"
                  viewBox="0 0 100 100"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="7"
                  />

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

        {isError && (
          <p className="mt-4 text-center text-sm text-form-text-caption">
            دریافت اطلاعات قبلی ممکن نشد.
          </p>
        )}
      </div>
    </section>
  );
}
