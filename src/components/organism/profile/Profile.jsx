
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import useProfile from "../../../core/hooks/useProfile";
import useUpdateProfile from "../../../core/hooks/useUpdateProfile";
import useUploadProfileImage from "../../../core/hooks/useUploadProfileImage";
import useSelectProfileImage from "../../../core/hooks/useSelectProfileImage";
import useDeleteProfileImage from "../../../core/hooks/useDeleteProfileImage";
import DatePickerModule from "react-multi-date-picker";
import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import gregorian from "react-date-object/calendars/gregorian";
import persian_fa from "react-date-object/locales/persian_fa";
import "leaflet/dist/leaflet.css";
import MapSelector from "./MapSelector";

const DatePicker = DatePickerModule.default;

const convertPersianNumbers = (value = "") => {
  return String(value)
    .replace(/[۰-۹]/g, (number) => "۰۱۲۳۴۵۶۷۸۹".indexOf(number))
    .replace(/[٠-٩]/g, (number) => "٠١٢٣٤٥٦٧٨٩".indexOf(number));
};

export default function Profile() {
  const { t, i18n } = useTranslation("panelContent");
  const direction = i18n.dir(i18n.language);

  const [activeTab, setActiveTab] = useState("personalInfo");

  const { data, isLoading, isError } = useProfile();
  const showSkeleton = isLoading;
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
    if (!data) return;

    setFormData({
      fName: data.fName || "",
      lName: data.lName || "",
      userName: data.userName || "",
      gmail: data.gmail || "",
      phoneNumber: data.phoneNumber || "",
      nationalCode: data.nationalCode || "",
      gender:
        data.gender === true ? "true" : data.gender === false ? "false" : "",
      birthDay: data.birthDay
        ? convertPersianNumbers(data.birthDay.slice(0, 10))
        : "",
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
        ? `${convertPersianNumbers(formData.birthDay)}T00:00:00`
        : null,
    };

    updateProfile.mutate(userData);
  };

  const tabs = [
    { key: "personalInfo", label: t("content.profile.tabs.personalInfo") },
    { key: "profileImage", label: t("content.profile.tabs.profileImage") },
    { key: "address", label: t("content.profile.tabs.address") },
    { key: "links", label: t("content.profile.tabs.links") },
  ];

  const profileImage =
    profileData.currentPictureAddress || "/images/Profile(1).png";

  const inputClass = showSkeleton
    ? "w-full rounded-xl bg-[#E4E4E4] animate-pulse px-4 py-3 text-sm text-transparent placeholder:text-transparent outline-none"
    : "w-full rounded-xl bg-input-background px-4 py-3 text-sm text-text outline-none transition focus:ring-1 focus:ring-primary-default";

  const labelClass = "mb-2 block text-sm text-text";

  const birthDayValue = formData.birthDay
    ? new DateObject({
        date: convertPersianNumbers(formData.birthDay),
        calendar: gregorian,
      })
        .convert(persian)
        .format("YYYY/MM/DD")
    : "";

  const profileImages = data?.userPicture?.length
    ? data.userPicture
    : data?.userImage || [];

  return (
    <section className="w-full" dir={direction}>
      <div className="mx-auto w-full">
        <div className="relative mb-6">
          <div className="h-[200px] w-full rounded-[20px] bg-primary-default" />

          <div
            className={`absolute -bottom-12 right-8 flex h-[120px] w-[120px] items-center justify-center rounded-full border-[7px] border-panel-profile-background ${
              showSkeleton
                ? "bg-[#E4E4E4] animate-pulse"
                : "bg-panel-profile-background"
            }`}
          >
            <img
              src={profileImage}
              alt={t("content.profile.imageAlt")}
              className={`h-full w-full rounded-full object-cover ${
                showSkeleton ? "invisible" : ""
              }`}
            />
          </div>
        </div>

        <div className="mt-[52px] mr-5 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-3">
              {showSkeleton ? (
                <div className="h-7 w-40 animate-pulse rounded-lg bg-[#E4E4E4]" />
              ) : (
                <h2 className="text-2xl font-bold text-text">
                  {`${profileData.fName} ${profileData.lName}`.trim() ||
                    t("content.profile.userName")}
                </h2>
              )}

              <span className="text-sm text-form-text-caption">
                ({t("content.profile.student")})
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-5 text-[16px] text-form-text-caption">
              <div className="flex gap-2">
                <img
                  src="/images/smart-phone-01-stroke-rounded 2 (1).png"
                  className="h-[20px] w-[20px]"
                  alt=""
                />
                {showSkeleton ? (
                  <span className="h-5 w-40 animate-pulse rounded-md bg-[#E4E4E4]" />
                ) : (
                  <span className="h-5 w-40">
                    {profileData.phoneNumber ||
                      t("content.profile.notRegistered")}
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                <img
                  src="/images/mail-02-stroke-rounded 1 (1).png"
                  className="h-[20px] w-[20px]"
                  alt=""
                />
                {showSkeleton ? (
                  <span className="h-5 w-40 animate-pulse rounded-md bg-[#E4E4E4]" />
                ) : (
                  <span className="h-5 w-40">
                    {profileData.gmail ||
                      t("content.profile.notRegistered")}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div dir={direction} className="ml-5 w-[200px] max-w-[330px] p-5">
            <h3 className="mb-3 text-sm text-form-text-caption">
              {t("content.profile.aboutMe")}
            </h3>

            {showSkeleton ? (
              <div className="space-y-2" aria-hidden="true">
                <div className="h-4 w-full animate-pulse rounded-md bg-[#E4E4E4]" />
                <div className="h-4 w-4/5 animate-pulse rounded-md bg-[#E4E4E4]" />
                <div className="h-4 w-3/5 animate-pulse rounded-md bg-[#E4E4E4]" />
              </div>
            ) : (
              <p className="text-sm leading-7 text-text">
                {profileData.userAbout ||
                  t("content.profile.noDescription")}
              </p>
            )}
          </div>
        </div>

        <div
          dir={direction}
          className="mt-8 grid grid-cols-2 gap-3 rounded-[20px] bg-neutral-disabled-bg p-3 shadow-card md:flex md:flex-wrap md:items-center md:gap-2 h-[110px]"
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`flex cursor-pointer min-h-[40px] w-full items-center justify-center rounded-full px-3 py-3 text-xs font-bold transition-all duration-300 md:min-h-0 md:w-auto md:rounded-full md:px-4 md:py-2 ${
                activeTab === tab.key
                  ? "bg-primary-default text-white shadow-sm text-[15px]"
                  : "bg-default-light text-form-text-caption hover:bg-light-gray"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-start gap-5 md:flex-row">
          <form
            aria-busy={showSkeleton}
            onSubmit={handleSubmit}
            dir={direction}
            className="w-full rounded-[20px] bg-form-background p-5 shadow-card md:p-6"
          >
            <h3 className="mb-6 text-lg font-bold text-text">
              {t(`content.profile.tabs.${activeTab}`)}
            </h3>

            <fieldset disabled={showSkeleton || !data} className="min-w-0">
              {activeTab === "personalInfo" && (
                <div className="grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2">
                  <div>
                    <label className={labelClass}>
                      {t("content.profile.fields.firstName")}
                    </label>
                    <input
                      name="fName"
                      value={formData.fName}
                      onChange={handleChange}
                      placeholder={t("content.profile.placeholders.firstName")}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      {t("content.profile.fields.lastName")}
                    </label>
                    <input
                      name="lName"
                      value={formData.lName}
                      onChange={handleChange}
                      placeholder={t("content.profile.placeholders.lastName")}
                      className={inputClass}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className={labelClass}>
                      {t("content.profile.aboutMe")}
                    </label>
                    <textarea
                      name="userAbout"
                      value={formData.userAbout}
                      onChange={handleChange}
                      placeholder={t("content.profile.placeholders.aboutMe")}
                      rows="1"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      {t("content.profile.fields.phoneNumber")}
                    </label>
                    <input
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      placeholder={t(
                        "content.profile.placeholders.phoneNumber",
                      )}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      {t("content.profile.fields.nationalCode")}
                    </label>
                    <input
                      name="nationalCode"
                      value={formData.nationalCode}
                      onChange={handleChange}
                      placeholder={t(
                        "content.profile.placeholders.nationalCode",
                      )}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      {t("content.profile.fields.email")}
                    </label>
                    <input
                      type="email"
                      name="gmail"
                      value={formData.gmail}
                      onChange={handleChange}
                      placeholder={t("content.profile.placeholders.email")}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      {t("content.profile.fields.birthDay")}
                    </label>
                    <DatePicker
                      calendar={persian}
                      locale={persian_fa}
                      value={birthDayValue}
                      onChange={(date) => {
                        setFormData((previousData) => ({
                          ...previousData,
                          birthDay: date
                            ? convertPersianNumbers(
                                date.convert(gregorian).format("YYYY-MM-DD"),
                              )
                            : "",
                        }));
                      }}
                      format="YYYY/MM/DD"
                      inputClass={inputClass}
                      calendarPosition="bottom-right"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className={labelClass}>
                      {t("content.profile.fields.homeAddress")}
                    </label>
                    <input
                      name="homeAdderess"
                      value={formData.homeAdderess}
                      onChange={handleChange}
                      placeholder={t(
                        "content.profile.placeholders.homeAddress",
                      )}
                      className={inputClass}
                    />
                  </div>

                  <div className="flex items-center gap-5">
                    <span className="text-sm text-text">
                      {t("content.profile.fields.gender")}
                    </span>

                    <label className="flex items-center gap-2 text-sm text-text">
                      <input
                        type="radio"
                        name="gender"
                        value="false"
                        checked={formData.gender === "false"}
                        onChange={handleChange}
                        className="accent-primary-default"
                      />
                      {t("content.profile.gender.female")}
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
                      {t("content.profile.gender.male")}
                    </label>
                  </div>
                </div>
              )}

              {activeTab === "profileImage" && (
                <div>
                  <p className="mb-5 text-sm text-form-text-caption">
                    {t("content.profile.selectImage")}
                  </p>

                  <div
                    dir="ltr"
                    className="flex flex-wrap items-center justify-end gap-3"
                  >
                    <label className="flex h-50 w-50 shrink-0 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-primary-default bg-default-light transition hover:bg-light-gray">
                      <img
                        src="/images/image-add-02-stroke-rounded 1.png"
                        className="mb-2 text-xl text-primary-default"
                        alt=""
                      />

                      <span className="text-center text-xs font-bold text-text">
                        {t("content.profile.addImage")}
                      </span>

                      <input
                        type="file"
                        accept="image/*"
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

                    {isLoading
                      ? [1, 2, 3].map((item) => (
                          <div
                            key={item}
                            className="h-36 w-36 shrink-0 animate-pulse rounded-xl bg-[#E4E4E4]"
                          />
                        ))
                      : profileImages.map((image) => {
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
                              className={`relative h-50 w-50 shrink-0 overflow-hidden rounded-xl border-2 bg-default-light transition ${
                                isSelected
                                  ? "border-primary-default"
                                  : "border-gray-300"
                              }`}
                            >
                              <img
                                src={imageAddress}
                                alt={t("content.profile.imageAlt")}
                                className="h-full w-full object-cover"
                              />

                              <div className="absolute bottom-1 left-1 flex items-center gap-1 rounded-full bg-white">
                                <button
                                  type="button"
                                  onClick={() =>
                                    selectProfileImage.mutate(imageId)
                                  }
                                  disabled={
                                    !imageId ||
                                    selectProfileImage.isPending ||
                                    isSelected
                                  }
                                  title={t("content.profile.selectImage")}
                                  className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-cover text-xs transition ${
                                    isSelected
                                      ? "bg-[url('/images/Frame238.png')]"
                                      : "bg-[url('/images/Frame238(1).png')]"
                                  } disabled:cursor-default`}
                                />

                                <button
                                  type="button"
                                  onClick={() => {
                                    deleteProfileImage.mutate(imageId, {
                                      onSuccess: () => {
                                        if (isSelected) {
                                          setProfileData((previousData) => ({
                                            ...previousData,
                                            currentPictureAddress: "",
                                          }));

                                          setFormData((previousData) => ({
                                            ...previousData,
                                            currentPictureAddress: "",
                                          }));
                                        }
                                      },
                                    });
                                  }}
                                  disabled={
                                    !imageId || deleteProfileImage.isPending
                                  }
                                  title={t("content.profile.deleteImage")}
                                  className="h-8 w-8 shrink-0 cursor-pointer bg-[url('/images/Frame239.png')] bg-cover bg-center disabled:cursor-not-allowed"
                                />
                              </div>
                            </div>
                          );
                        })}
                  </div>

                  {selectProfileImage.isPending && (
                    <p className="mt-4 text-sm text-form-text-caption">
                      {t("content.profile.selectingImage")}
                    </p>
                  )}

                  {uploadProfileImage.isPending && (
                    <p className="mt-4 text-sm text-form-text-caption">
                      {t("content.profile.uploadingImage")}
                    </p>
                  )}

                  {uploadProfileImage.isError && (
                    <p className="mt-4 text-sm text-red-500">
                      {t("content.profile.uploadError")}
                    </p>
                  )}

                  {selectProfileImage.isError && (
                    <p className="mt-4 text-sm text-red-500">
                      {t("content.profile.selectError")}
                    </p>
                  )}

                  {selectProfileImage.isSuccess && (
                    <p className="mt-4 text-sm text-green-600">
                      {t("content.profile.selectSuccess")}
                    </p>
                  )}
                </div>
              )}

              {activeTab === "address" && (
                <div>
                  <label className={labelClass}>
                    {t("content.profile.fields.residenceAddress")}
                  </label>

                  <MapSelector
                    onSelect={(location) => {
                      setFormData((previousData) => ({
                        ...previousData,
                        homeAdderess: location.address,
                      }));
                    }}
                  />

                  <div className="mt-4">
                    <label className={labelClass}>
                      {t("content.profile.selectedAddress")}
                    </label>

                    <textarea
                      name="homeAdderess"
                      value={formData.homeAdderess}
                      readOnly
                      rows="3"
                      placeholder={t(
                        "content.profile.placeholders.mapAddress",
                      )}
                      className={inputClass}
                    />
                  </div>
                </div>
              )}

              {activeTab === "links" && (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label className={labelClass}>
                      {t("content.profile.fields.linkedin")}
                    </label>
                    <input
                      name="linkdinProfile"
                      value={formData.linkdinProfile}
                      onChange={handleChange}
                      placeholder={t("content.profile.placeholders.linkedin")}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      {t("content.profile.fields.telegram")}
                    </label>
                    <input
                      name="telegramLink"
                      value={formData.telegramLink}
                      onChange={handleChange}
                      placeholder={t("content.profile.placeholders.telegram")}
                      className={inputClass}
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={!data || updateProfile.isPending}
                className="mt-6 rounded-xl bg-primary-default px-8 py-3 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {updateProfile.isPending
                  ? t("content.profile.submitting")
                  : t("content.profile.submit")}
              </button>
            </fieldset>
          </form>

          {activeTab === "personalInfo" && (
            <div className="order-first flex h-[200px] w-full flex-col items-center justify-center rounded-[20px] bg-form-background shadow-card md:order-none md:w-[200px]">
              <h3 className="mb-4 text-sm font-bold text-text">
                {t("content.profile.completionTitle")}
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
                  <span className="h-6 w-12 animate-pulse rounded-md bg-[#E4E4E4]" />
                ) : (
                  <span className="text-xl font-bold text-primary-default">
                    {data?.profileCompletionPercentage ?? 0}%
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {isLoading && (
          <p className="mt-4 text-center text-sm text-form-text-caption">
            {t("content.profile.loading")}
          </p>
        )}

        {isError && (
          <p className="mt-4 text-center text-sm text-form-text-caption">
            {t("content.profile.loadError")}
          </p>
        )}
      </div>
    </section>
  );
}
