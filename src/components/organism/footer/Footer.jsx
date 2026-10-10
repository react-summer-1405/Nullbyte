import { Link } from "react-router-dom";

const Footer = () => {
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
    { name: "LinkedIn", src: "/public/linkedin-icon.png", to: "/" },
    { name: "WhatsApp", src: "/public/whatsapp-icon.png", to: "/" },
    { name: "Facebook", src: "/public/facebook-icon.png", to: "/" },
    { name: "Twitter", src: "/public/twitter-icon.png", to: "/" },
    { name: "Instagram", src: "/public/instagram-icon.png", to: "/" },
    
    


  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer 
     dir="rtl" 
     className="@container px-[3vw] pt-[2vw] pb-4 "
    >
      <div
       className="relative rounded-2xl bg-footer-background text-footer-text shadow-card flex  flex-col items-center justify-center ">
        <button
          type="button"
          onClick={scrollToTop}
          className="absolute -top-2 left-[7.3%] flex h-[84px] w-[88px] items-center justify-center rounded-2xl bg-primary-default shadow-lg transition-opacity hover:bg-primary-hover"
        >
          <img
            src="/public/arrow-up.png"
            alt=""
            className="h-8 w-6"
          />
        </button>

        <div  className="flex flex-row flex-wrap  gap-5 px-4 pb-8 pt-13 lg:gap-5">



          <div className=" w-full flex-col items-start lg:w-[283px] lg:shrink-0">
            <img
              src="/headerLogo.png"
              alt="آکادمی کد نویس سبق"
              className="mb-6 h-10 w-auto object-contain"
            />
            <p className="text-[12px] leading-[150%] text-footer-text-list w-[250px]">
             گروه بازرگانی آهن یک با بیش از یک دهه سابقه ، با نگاهی متفاوت پاسخگوی نیاز تمامی مشتریان در زمینه تامین و توزیع انواع مقاطع و ورق فولادی ، اتصالات ، شیرآلات صنعتی و سایر تجهیزات در صنایع نفت و گاز و پتروشیمی ، ساختمانی و آبرسانی با دو شعبه فعال در بازار آهن شاد آباد و پونک ، به دو صورت آنلاین و حضوری ، امکان تامین کالاهای مورد نیاز صنایع مطابق با استاندارد های روز دنیا را فراهم نموده است.
            </p>
          </div>

          <div className="flex flex-col items-start max-[900px]:hidden">
            <h2 className="mb-3 text-lg font-bold text-footer-text">
              لینک‌های مفید
            </h2>
            <div className="mb-3  w-[30px] h-[4px] bg-[#0cbde2] rounded-[2px]"></div>

            <ul className="flex flex-col gap-4">
              {usefulLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-footer-text-list transition-colors "
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>


          <div className="flex flex-col items-start max-[800px]:hidden">
            <h2 className=" mb-3 text-lg font-bold text-footer-text">
              شرکت ما
            </h2>
            <div className="mb-3  w-[30px] h-[4px] bg-[#0cbde2] rounded-[2px]"></div>

            <ul className=" flex flex-col gap-4">
              {companyLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-footer-text-list transition-colors "
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>


          <div className="w-[210px] flex flex-col items-start ">
            <h2 className="mb-3 text-lg font-bold text-footer-text">
              در تماس باشید
            </h2>
            <div className="mb-3  w-[30px] h-[4px] bg-[#0cbde2] rounded-[2px]"></div>

            <p className="max-w-xs text-sm leading-7 text-footer-text-list">
             هنگامی که یک چاپگر ناشناس گرفت
            نوع گالی و درهم 
            </p>
          </div>

            <div className="w-[111px] flex flex-col items-center justify-center ">
            <img
              src="/public/samandehi.png"
              alt=""
              className="mb-6 h-[111px] w-[111px] object-contain"
            />
          </div>



        </div>

        <div className="w-fit h-fit bg-footer-copyright-background gap-[100px]  mb-10 flex flex-col items-center justify-between  rounded-xl bg-footer-bar px-4 py-3 sm:mx-8 sm:flex-row">
            <div className="hidden flex justify-center items-center gap-3 @[700px]:flex" >
              <img
                src="/public/copyright.svg"
                alt=""
                className=" h-6 w-6 "
              />
              <p className=" text-center text-xs text-footer-copyright-text ">
                 تمام حقوق مادی و معنوی این طراحی متعلق به امیر محمد خیرآبادی می‌باشد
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