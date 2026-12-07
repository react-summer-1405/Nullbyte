
import PanelSearch from "../../../../molecule/panelSearch/PanelSearch";
import course from "../../../../../../public/javaScript.jpg";
import Button from "../../../../atom/button/Button";
import { useState } from "react";
import { useUserPaylist } from "../../../../../core/hooks/useUserPaylist";
import { useTranslation } from "react-i18next";

const Payment = () => {
  const { t, i18n } = useTranslation("panelContent");
  const direction = i18n.dir(i18n.language);

  const [accept, setaccept] = useState(false);

  const { data } = useUserPaylist();
  const response = data ?? [];

  return (
    <div className="flex flex-col gap-6" dir={direction}>
      <div>
        <h1 className="text-[32px] text-text-form font-bold">
          {t("content.payment.title")}
        </h1>
      </div>

      <div className="w-full bg-header-background flex flex-col gap-10 p-5 drop-shadow-2xl h-150 rounded-2xl">
        <div className="w-[295px]">
          <PanelSearch />
        </div>

        <div className="flex flex-col gap-6 justify-center items-center">
          {response.length == 0 ? (
            <div>
              <p className="text-text-form font-bold text-[32px] relative top-10">
                {t("content.payment.notFound")}
              </p>
            </div>
          ) : (
            <div className="bg-header-background p-4 flex flex-col gap-6 drop-shadow-2xl w-257.5 rounded-2xl">
              <table className="flex justify-between items-center">
                <thead>
                  <div className="flex gap-4 items-center">
                    <img className="w-[73px] h-15.5 rounded-xl" src={course} />

                    <h2 className="font-bold text-[24px] text-text-form">
                      {t("content.payment.courseName")}
                    </h2>
                  </div>
                </thead>

                <tmain>
                  <div className="flex gap-25 items-center">
                    <div>
                      <p className="text-text-form text-[18px]">
                        1405/02/01
                      </p>
                    </div>

                    <div>
                      {accept ? (
                        <Button
                          theme={"light_success_bordered"}
                          className={
                            "rounded-full leading-4 w-24 text-[16px] h-10"
                          }
                        >
                          {t("content.payment.approved")}
                        </Button>
                      ) : (
                        <Button
                          className={"rounded-full"}
                          theme={"light_danger_bordered"}
                        >
                          {t("content.payment.notApproved")}
                        </Button>
                      )}
                    </div>

                    <div>
                      <p className="text-[18px] text-text-form">
                        200000 {t("content.currency")}
                      </p>
                    </div>
                  </div>
                </tmain>

                <tfoot>
                  <Button
                    theme={"light_default_primary"}
                    className={"rounded-2xl font-bold"}
                    disabled={!accept}
                  >
                    {t("content.payment.pay")}
                  </Button>
                </tfoot>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Payment;
