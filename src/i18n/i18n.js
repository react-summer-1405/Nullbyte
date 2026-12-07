
import i18n from "i18next";
import { initReactI18next } from "react-i18next";


import faLearningCommunity from "./locales/fa/landing/learningCommunity.json";
import enLearningCommunity from "./locales/en/landing/learningCommunity.json";
import faHeroSection from "./locales/fa/landing/heroSection.json";
import enHeroSection from "./locales/en/landing/heroSection.json";
import faNewCoursesSection from "./locales/fa/landing/newCoursesSection.json";
import enNewCoursesSection from "./locales/en/landing/newCoursesSection.json";
import faTeachersSection from "./locales/fa/landing/teachersSection.json";
import enTeachersSection from "./locales/en/landing/teachersSection.json";
import faYourRoadmap from "./locales/fa/landing/yourRoadmap.json";
import enYourRoadmap from "./locales/en/landing/yourRoadmap.json";
import faTopCoursesSection from "./locales/fa/landing/topCoursesSection.json";
import enTopCoursesSection from "./locales/en/landing/topCoursesSection.json";
import faPopularCategories from "./locales/fa/landing/popularCategories.json";
import enPopularCategories from "./locales/en/landing/popularCategories.json";
import faCommentsSection from "./locales/fa/landing/commentsSection.json";
import enCommentsSection from "./locales/en/landing/commentsSection.json";
import faLastedNewsSection from "./locales/fa/landing/lastedNewsSection.json";
import enLastedNewsSection from "./locales/en/landing/lastedNewsSection.json";

import faFooter from "./locales/fa/footer/footer.json";
import enFooter from "./locales/en/footer/footer.json";

import faHeader from "./locales/fa/header/header.json";
import enHeader from "./locales/en/header/header.json";

import faTrend from "./locales/fa/coursesLD/trend.json";
import enTrend from "./locales/en/coursesLD/trend.json";
import faCourseSearch from "./locales/fa/coursesLD/courseSearch.json";
import enCourseSearch from "./locales/en/coursesLD/courseSearch.json";
import faCourseFilters from "./locales/fa/coursesLD/courseFilters.json";
import enCourseFilters from "./locales/en/coursesLD/courseFilters.json";
import faNewsHero from "./locales/fa/coursesLD/newsHero.json";
import enNewsHero from "./locales/en/coursesLD/newsHero.json";

import faTeachersMainSub from "./locales/fa/teachers/teachersMainSub.json";
import enTeachersMainSub from "./locales/en/teachers/teachersMainSub.json";
import faTeachersSub from "./locales/fa/teachers/teachersSub.json";
import enTeachersSub from "./locales/en/teachers/teachersSub.json";

import faContactUs from "./locales/fa/contactUs/contactUs.json";
import enContactUs from "./locales/en/contactUs/contactUs.json";

import faNewsDetails from "./locales/fa/newsDetails/newsDetails.json";
import enNewsDetails from "./locales/en/newsDetails/newsDetails.json";

import faCourseDetails from "./locales/fa/courseDetails/courseDetails.json";
import enCourseDetails from "./locales/en/courseDetails/courseDetails.json";

import faTeacherDetails from "./locales/fa/teacherDetails/teacherDetails.json";
import enTeacherDetails from "./locales/en/teacherDetails/teacherDetails.json";

import faSidePanel from "./locales/fa/panel/sidePanel/sidePanel.json";
import enSidePanel from "./locales/en/panel/sidePanel/sidePanel.json";
import faPanelContent from "./locales/fa/panel/content/panelContent.json";
import enPanelContent from "./locales/en/panel/content/panelContent.json";
i18n.use(initReactI18next).init({
  resources: {
    fa: {
      learningCommunity: faLearningCommunity,
      heroSection: faHeroSection,
      newCoursesSection: faNewCoursesSection,
      teachersSection: faTeachersSection,
      yourRoadmap: faYourRoadmap,
      topCoursesSection: faTopCoursesSection,
      popularCategories: faPopularCategories,
      commentsSection: faCommentsSection,
      lastedNewsSection: faLastedNewsSection,
      footer: faFooter,
      header: faHeader,
      trend: faTrend,
      courseSearch: faCourseSearch,
      courseFilters: faCourseFilters,
      newsHero: faNewsHero,
      teachersMainSub: faTeachersMainSub,
      teachersSub: faTeachersSub,
      contactUs: faContactUs,
      newsDetails: faNewsDetails,
      courseDetails: faCourseDetails,
      teacherDetails: faTeacherDetails,
      sidePanel: faSidePanel,
      panelContent:faPanelContent,
    },
    en: {
      learningCommunity: enLearningCommunity,
      heroSection: enHeroSection,
      newCoursesSection: enNewCoursesSection,
      teachersSection: enTeachersSection,
      yourRoadmap: enYourRoadmap,
      topCoursesSection: enTopCoursesSection,
      popularCategories: enPopularCategories,
      commentsSection: enCommentsSection,
      lastedNewsSection: enLastedNewsSection,
      footer: enFooter,
      header: enHeader,
      trend: enTrend,
      courseSearch: enCourseSearch,
      courseFilters: enCourseFilters,
      newsHero: enNewsHero,
      teachersMainSub: enTeachersMainSub,
      teachersSub: enTeachersSub,
      contactUs: enContactUs,
      newsDetails: enNewsDetails,
      courseDetails: enCourseDetails,
      teacherDetails: enTeacherDetails,
      sidePanel: enSidePanel,
      panelContent:enPanelContent,

    },
  },

  lng: "fa",
  fallbackLng: "fa",

  ns: [
    "translation",
    "learningCommunity",
    "heroSection",
    "newCoursesSection",
    "yourRoadmap",
    "topCoursesSection",
    "popularCategories",
    "commentsSection",
    "lastedNewsSection",
    "footer",
    "header",
    "trend",
    "courseSearch",
    "courseFilters",
    "newsHero",
    "teachersMainSub",
    "teachersSub",
    "contactUs",
    "newsDetails",
    "courseDetails",
    "teacherDetails",
    "sidePanel",
    "panelContent",

  ],
  interpolation: {
    escapeValue: false,
  },
});

i18n.on("languageChanged", (language) => {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
});

export default i18n;
