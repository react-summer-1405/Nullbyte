import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import FooterSkeleton from "./FooterSkeleton";

const Footer = () => {
  const [showSkeleton, setShowSkeleton] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSkeleton(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const usefulLinks = [
    { label: "ارزش‌های ما", to: "/" },
    { label: "هیئت مشاوران ما", to: "/" },
    { label: "شرکای ما", to: "/" },
    { label: "شرکت شدن", to: "/" },
    { label: "در Future Learn کار کنید", to: "/" },
    { label: "Quizlet Plus", to: "/" },
  ];

  const companyLinks = [
    { label: "با ما تماس بگیرید", to: "/" },
    { label: "معلم شوید", to: "/" },
    { label: "وبلاگ", to: "/" },
    { label: "مربی", to: "/" },
    { label: "مناسبت‌ها", to: "/" },
  ];

  const socialLinks = [
    { name: "LinkedIn", src: "/linkedin-icon.png", to: "/" },
    { name: "WhatsApp", src: "/whatsapp-icon.png", to: "/" },
    { name: "Facebook", src: "/facebook-icon.png", to: "/" },
    { name: "Twitter", src: "/twitter-icon.png", to: "/" },
    { name: "Instagram", src: "/instagram-icon.png", to: "/" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (showSkeleton) {
    return <FooterSkeleton />;
  }

  return (
    <footer dir="rtl" className="@container mt-[50px] pt-[2vw] pb-4">
      <div className="relative flex min-w-[350px] flex-col items-center justify-center rounded-[50px] text-footer-text shadow-card">

        <div className="absolute inset-y-0 left-0 z-0 w-[235px] rounded-[40px] rounded-t-none bg-[url('/footer-light-bg-1.png')] bg-left-top bg-no-repeat dark:bg-[url('/footer-dark-bg-1.png')]" />

        <div className="absolute inset-y-0 right-0 left-[230px] z-0 rounded-[40px] rounded-l-none bg-[url('/footer-light-bg-2.png')] bg-cover bg-no-repeat dark:bg-[url('/footer-dark-bg-2.png')]" />

        <div className="absolute bottom-0 left-0 z-0 h-[350px] w-full rounded-[40px] bg-footer-background bg-cover bg-bottom bg-no-repeat" />


        <button
          type="button"
          onClick={scrollToTop}
          aria-label="رفتن به بالای صفحه"
          className="absolute -top-2 left-[105px] z-25 flex h-[84px] w-[88px] items-center justify-center rounded-2xl bg-primary-default shadow-lg transition-colors hover:bg-primary-hover"
        >
          <img src="/arrow-up.png" alt="" className="h-8 w-6" />
        </button>


        <div className="z-20 mt-[60px] flex flex-row flex-wrap justify-center gap-5 px-10 pt-13 pb-8 lg:gap-5">

          <div className="flex flex-col items-start lg:w-[263px] lg:shrink-0">
            <img
              src="/headerLogo.png"
              alt="آکادمی کد نویس سبق"
              className="mb-6 h-10 w-auto object-contain"
            />

            <p className="w-[250px] text-[12px] leading-[150%] text-footer-text-list">
              گروه بازرگانی آهن یک با بیش از یک دهه سابقه، با نگاهی متفاوت
              پاسخگوی نیاز تمامی مشتریان در زمینه تامین و توزیع انواع مقاطع و
              ورق فولادی، اتصالات، شیرآلات صنعتی و سایر تجهیزات در صنایع نفت و
              گاز و پتروشیمی، ساختمانی و آبرسانی با دو شعبه فعال در بازار آهن
              شادآباد و پونک، به دو صورت آنلاین و حضوری، امکان تامین کالاهای
              مورد نیاز صنایع مطابق با استانداردهای روز دنیا را فراهم نموده
              است.
            </p>
          </div>

          <div className="hidden flex-col items-start max-[1000px]:hidden min-[1001px]:flex">
            <h2 className="mb-3 text-lg font-bold text-footer-text">
              لینک‌های مفید
            </h2>

            <div className="mb-3 h-[4px] w-[30px] rounded-[2px] bg-[#0cbde2]" />

            <ul className="flex flex-col gap-4">
              {usefulLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-footer-text-list transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>


          <div className="hidden flex-col items-start min-[901px]:flex">
            <h2 className="mb-3 text-lg font-bold text-footer-text">
              شرکت ما
            </h2>

            <div className="mb-3 h-[4px] w-[30px] rounded-[2px] bg-[#0cbde2]" />

            <ul className="flex flex-col gap-4">
              {companyLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-footer-text-list transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>


          <div className="flex flex-col items-start">
            <h2 className="mb-3 text-lg font-bold text-footer-text">
              در تماس باشید
            </h2>

            <div className="mb-3 h-[4px] w-[30px] rounded-[2px] bg-[#0cbde2]" />

            <p className="w-[230px] text-sm leading-7 text-footer-text-list">
              هنگامی که یک چاپگر ناشناس گرفت نوع گالی و درهم
            </p>
          </div>


          <div className="flex h-[161px] w-[161px] items-center justify-center sm:pt-[50px] lg:pt-[100px]">
            <img
              src="/samandehi.png"
              alt=""
              className="mb-6 h-[111px] w-[111px] object-contain"
            />
          </div>
        </div>


        <div className="z-20 mb-10 flex w-auto flex-col items-center justify-between gap-5 rounded-xl bg-footer-copyright-background px-4 py-3 sm:mx-8 sm:flex-row sm:gap-[50px] lg:gap-[300px]">

          <div className="hidden w-full items-center justify-center gap-3 @[700px]:flex">
            <img src="/copyright.svg" alt="" className="h-6 w-6 shrink-0" />

            <p className="w-full text-center text-xs text-footer-copyright-text">
              تمام حقوق مادی و معنوی این طراحی متعلق به امیر محمد خیرآبادی
              می‌باشد
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.to}
                aria-label={social.name}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-footer-social transition-opacity hover:opacity-70"
              >
                <img
                  src={social.src}
                  alt=""
                  className="h-full w-full object-contain"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;