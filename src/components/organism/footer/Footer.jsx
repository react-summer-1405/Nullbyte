
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation("footer");

  const usefulLinks = [
    { key: "values", to: "/" },
    { key: "advisoryBoard", to: "/" },
    { key: "partners", to: "/" },
    { key: "joinUs", to: "/" },
    { key: "workAtFutureLearn", to: "/" },
    { key: "quizletPlus", to: "/" },
  ];

  const companyLinks = [
    { key: "contactUs", to: "/" },
    { key: "becomeTeacher", to: "/" },
    { key: "blog", to: "/" },
    { key: "coach", to: "/" },
    { key: "events", to: "/" },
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

  return (
    <footer className="@container mt-[20px] pt-[2vw] pb-4">
      <div className="relative flex min-w-[350px] flex-col items-center justify-center rounded-[50px] text-footer-text shadow-card px-10">
        <div className="absolute inset-y-0 left-0 z-0 w-[235px] rounded-[40px] rounded-t-none bg-[url('/footer-light-bg-1.png')] bg-left-top bg-no-repeat dark:bg-[url('/footer-dark-bg-1.png')]" />

        <div className="absolute inset-y-0 right-0 left-[230px] z-0 rounded-[40px] rounded-l-none bg-[url('/footer-light-bg-2.png')] bg-cover bg-no-repeat dark:bg-[url('/footer-dark-bg-2.png')]" />

        <div className="absolute bottom-0 left-0 z-0 h-[350px] w-full rounded-[40px] bg-footer-background bg-cover bg-bottom bg-no-repeat" />

        <button
          type="button"
          onClick={scrollToTop}
          aria-label={t("backToTop")}
          title={t("backToTop")}
          className="absolute -top-2 left-[105px] z-25 flex h-[84px] w-[88px] items-center justify-center rounded-2xl bg-primary-default shadow-lg transition-colors hover:bg-primary-hover"
        >
          <img src="/arrow-up.png" alt="" className="h-8 w-6" />
        </button>

        <div className="w-full z-20 mt-[60px] flex flex-row flex-wrap justify-between gap-5 px-10 pt-13 pb-8 lg:gap-5">
          <div className="flex flex-col items-start lg:w-[263px] lg:shrink-0">
            <img
              src="/headerLogo.png"
              alt={t("logoAlt")}
              className="mb-6 h-10 w-auto object-contain"
            />

            <p className="w-[250px] text-[12px] leading-[150%] text-footer-text-list">
              {t("companyDescription")}
            </p>
          </div>

          <div className="flex gap-10">
            <div className="hidden flex-col items-start max-[1000px]:hidden min-[1001px]:flex">
              <h2 className="mb-3 text-lg font-bold text-footer-text">
                {t("usefulLinksTitle")}
              </h2>

              <div className="mb-3 h-[4px] w-[30px] rounded-[2px] bg-[#0cbde2]" />

              <ul className="flex flex-col gap-4">
                {usefulLinks.map((item) => (
                  <li key={item.key}>
                    <Link
                      to={item.to}
                      className="text-sm text-footer-text-list transition-colors"
                    >
                      {t(`usefulLinks.${item.key}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hidden flex-col items-start min-[901px]:flex">
              <h2 className="mb-3 text-lg font-bold text-footer-text">
                {t("companyTitle")}
              </h2>

              <div className="mb-3 h-[4px] w-[30px] rounded-[2px] bg-[#0cbde2]" />

              <ul className="flex flex-col gap-4">
                {companyLinks.map((item) => (
                  <li key={item.key}>
                    <Link
                      to={item.to}
                      className="text-sm text-footer-text-list transition-colors"
                    >
                      {t(`companyLinks.${item.key}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-start">
              <h2 className="mb-3 text-lg font-bold text-footer-text">
                {t("stayInTouch")}
              </h2>

              <div className="mb-3 h-[4px] w-[30px] rounded-[2px] bg-[#0cbde2]" />

              <p className="w-[230px] text-sm leading-7 text-footer-text-list">
                {t("contactDescription")}
              </p>
            </div>
          </div>

          <div className="flex h-[161px] w-[161px] items-center justify-center sm:pt-[50px] lg:pt-[100px]">
            <img
              src="/samandehi.png"
              alt={t("samandehiAlt")}
              className="mb-6 h-[111px] w-[111px] object-contain"
            />
          </div>
        </div>

        <div className="z-20 mb-10 flex w-[100%] flex-col items-center justify-between gap-5 rounded-xl bg-footer-copyright-background px-4 py-3 sm:mx-8 sm:flex-row sm:gap-[50px] lg:gap-[300px] border">
          <div className="hidden w-auto items-center justify-center gap-3 @[700px]:flex">
            <img src="/copyright.svg" alt="" className="h-6 w-6 shrink-0" />

            <p className="w-auto text-center text-xs text-footer-copyright-text">
              {t("copyright")}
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
