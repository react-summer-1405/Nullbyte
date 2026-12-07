
import i18n from "../../i18n/i18n";

const LanguageToggle = () => {
  const handleLanguageChange = async () => {
    console.log("LanguageToggle clicked");

    const nextLanguage = i18n.language.startsWith("fa")
      ? "en"
      : "fa";

    await i18n.changeLanguage(nextLanguage);

    console.log("i18next language changed:", nextLanguage);

    document.documentElement.lang = nextLanguage;
    document.documentElement.dir =
      nextLanguage === "fa" ? "rtl" : "ltr";

    setTimeout(() => {
      console.log("درخواست رفرش اسلایدر ارسال شد");

      window.dispatchEvent(
        new Event("refresh-courses-slider")
      );
    }, 1500);
  };

  return (
    <button
      type="button"
      className="custom-translate-button"
      onClick={handleLanguageChange}
      aria-label="تغییر زبان"
      title="تغییر زبان"
      style={{
        position: "fixed",
        bottom: "100px",
        right: "0px",
        zIndex: 9999,
        width: "45px",
        height: "45px",
        padding: "10px",
        border: "none",
        borderRadius: "50%",
        backgroundColor: "var(--default-primary-default)",
        cursor: "pointer",
        transition: "transform 0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
      }}
    >
      <img
        src="/LayeredTranslateStyleIcon.png"
        alt="Translate"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    </button>
  );
};

export default LanguageToggle;
