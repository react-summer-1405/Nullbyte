
import { useTranslation } from "react-i18next";

const Map = ({ showSkeleton }) => {
  const { t } = useTranslation("contactUs");

  return (
    <div className="w-[clamp(600px,93vw,1316px)] h-89 max-sm:flex-col items-center max-sm:h-178.5 flex gap-10">
      <div className="w-92 h-89 max-sm:p-5 bg-map-bg rounded-3xl flex flex-col gap-5 items-center justify-center">
        
        {/* Website */}
        <div className="bg-address-bg w-81.5 flex items-center gap-3.5 p-2 h-17 rounded-2xl">
          <svg
            width="40"
            height="40"
            viewBox="0 0 42 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={showSkeleton ? "text-[#E4E4E4]" : "text-viewCard-icon"}
          >
            <path
              d="M38.7485 16.75C38.7314 9.58087 38.5222 5.80629 35.9675 3.38604C33.185 0.75 28.7067 0.75 19.75 0.75C10.7933 0.75 6.31497 0.75 3.53249 3.38604C0.75 6.02208 0.75 10.2647 0.75 18.75C0.75 27.2353 0.75 31.4779 3.53249 34.114C5.98526 36.4376 9.75579 36.713 16.75 36.7456"
              strokeWidth="1.5"
              strokeLinecap="round"
              stroke="currentColor"
            />
            <path
              d="M26.75 31.75C26.75 31.75 27.75 31.75 28.75 33.75C28.75 33.75 31.9265 28.75 34.75 27.75"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="currentColor"
            />
            <path
              d="M40.75 30.75C40.75 36.2728 36.2728 40.75 30.75 40.75C25.2272 40.75 20.75 36.2728 20.75 30.75C20.75 25.2272 25.2272 20.75 30.75 20.75C36.2728 20.75 40.75 25.2272 40.75 30.75Z"
              strokeWidth="1.5"
              strokeLinecap="round"
              stroke="currentColor"
            />
            <path
              d="M0.75 13.75H38.75"
              strokeWidth="1.5"
              strokeLinejoin="round"
              stroke="currentColor"
            />
            <path
              d="M9.74961 7.75H9.76758"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="currentColor"
            />
            <path
              d="M17.7496 7.75H17.7676"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="currentColor"
            />
          </svg>

          <div className="flex flex-col gap-1">
            {showSkeleton ? (
              <>
                <span className="block w-28 h-3 rounded-sm bg-[#E4E4E4] animate-pulse" />
                <span className="block w-28 h-3 rounded-sm bg-[#E4E4E4] animate-pulse" />
              </>
            ) : (
              <>
                <h3 className="text-[18px] font-bold text-text-address">
                  {t("map.website")}
                </h3>
                <p className="text-[14px] text-text-caption font-bold">
                  www.BaHr-AC.ir
                </p>
              </>
            )}
          </div>
        </div>

        {/* Phone */}
        <div className="bg-address-bg w-81.5 flex items-center gap-3.5 p-2 h-17 rounded-2xl">
          <svg
            width="40"
            height="42"
            viewBox="0 0 40 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={showSkeleton ? "text-[#E4E4E4]" : "text-viewCard-icon"}
          >
            <path
              d="M10.137 21.7639L6.23076 24.6838C4.46325 26.005 3.64052 26.6436 3.18169 27.6593C2.75 28.6148 2.75 29.7353 2.75 31.9762C2.75 36.005 2.75 38.0194 3.8216 39.3108C5.18818 40.9575 8.49393 40.7406 10.5667 40.7406H30.9333C33.006 40.7406 36.3804 40.8749 37.6784 39.3108C38.75 38.0194 38.75 36.005 38.75 31.9762C38.75 29.7353 38.75 28.6148 38.3183 27.6593C37.8594 26.6436 37.0368 26.005 35.2692 24.6838L31.363 21.7639C30.2698 20.9467 29.1541 20.3911 27.8693 20.031C26.406 19.6208 25.75 18.7802 25.75 16.9838C25.75 11.9415 15.75 12.4264 15.75 16.9838C15.75 18.7802 15.094 19.6208 13.6307 20.031C12.3561 20.3883 11.2389 20.9402 10.137 21.7639Z"
              strokeWidth="1.5"
              stroke="currentColor"
            />
            <path
              d="M24.75 30.2237C24.75 32.5491 22.9591 34.4342 20.75 34.4342C18.5409 34.4342 16.75 32.5491 16.75 30.2237C16.75 27.8983 18.5409 26.0132 20.75 26.0132C22.9591 26.0132 24.75 27.8983 24.75 30.2237Z"
              strokeWidth="1.5"
              stroke="currentColor"
            />
            <path
              d="M10.6703 2.21889C8.03341 3.01136 6.13768 3.99446 4.4029 5.18064C1.65637 7.05862 0.478864 10.4427 0.802142 13.7082C0.938772 15.0883 1.99129 15.7482 3.21178 15.3912C4.13903 15.1199 5.06776 14.8559 5.98922 14.5682C8.68411 13.7268 9.31798 12.7039 9.69249 9.8002L10.6703 2.21889ZM10.6703 2.21889C17.1872 0.260369 24.3128 0.260369 30.8297 2.21889M30.8297 2.21889C33.4666 3.01136 35.3623 3.99446 37.0971 5.18064C39.8436 7.05862 41.0211 10.4427 40.6979 13.7082C40.5612 15.0883 39.5087 15.7482 38.2882 15.3912C37.361 15.1199 36.4322 14.8559 35.5108 14.5682C32.8159 13.7268 32.182 12.7039 31.8075 9.8002L30.8297 2.21889Z"
              strokeWidth="1.5"
              strokeLinejoin="round"
              stroke="currentColor"
            />
          </svg>

          <div className="flex flex-col gap-1">
            {showSkeleton ? (
              <>
                <span className="block w-28 h-3 rounded-sm bg-[#E4E4E4] animate-pulse" />
                <span className="block w-28 h-3 rounded-sm bg-[#E4E4E4] animate-pulse" />
              </>
            ) : (
              <>
                <h3 className="text-[18px] font-bold text-text-address">
                  {t("map.phone")}
                </h3>
                <p className="text-[14px] text-text-caption font-bold">
                  0933-296-5018
                </p>
              </>
            )}
          </div>
        </div>

        {/* Telegram */}
        <div className="bg-address-bg w-81.5 flex items-center gap-3.5 p-2 h-17 rounded-2xl">
          <svg
            width="40"
            height="40"
            viewBox="0 0 42 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={showSkeleton ? "text-[#E4E4E4]" : "text-viewCard-icon"}
          >
            <path
              d="M20.7209 26.9447L27.2036 34.7247C29.6054 37.6072 30.8064 39.0484 32.0634 38.6975C33.3205 38.3467 33.7515 36.4499 34.6136 32.6564L39.3958 11.613C40.7235 5.7703 41.3874 2.84896 39.9117 1.40806C38.436 -0.032849 35.878 1.03914 30.7622 3.18311L7.02752 13.13C2.93585 14.8447 0.890016 15.7021 0.760132 17.1756C0.746846 17.3263 0.746626 17.4781 0.759474 17.6289C0.885078 19.1028 2.92843 19.9674 7.0151 21.6965C8.86677 22.48 9.7926 22.8717 10.4564 23.6219C10.531 23.7063 10.6028 23.7936 10.6716 23.8838C11.2832 24.6859 11.5442 25.7387 12.0662 27.8443L13.0431 31.7848C13.551 33.8337 13.805 34.8582 14.4702 34.9978C15.1353 35.1375 15.7145 34.288 16.8728 32.5891L20.7209 26.9447ZM20.7209 26.9447L20.0852 26.2455C19.3619 25.4497 19.0002 25.0518 19.0002 24.5574C19.0002 24.0629 19.3619 23.665 20.0852 22.8693L27.2312 15.008"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="currentColor"
            />
          </svg>

          <div className="flex flex-col gap-1">
            {showSkeleton ? (
              <>
                <span className="block w-28 h-3 rounded-sm bg-[#E4E4E4] animate-pulse" />
                <span className="block w-28 h-3 rounded-sm bg-[#E4E4E4] animate-pulse" />
              </>
            ) : (
              <>
                <h3 className="text-[18px] font-bold text-text-address">
                  {t("map.telegram")}
                </h3>
                <p className="text-[14px] text-text-caption font-bold">
                  https://t.me/Bahr_AC
                </p>
              </>
            )}
          </div>
        </div>

        {/* Instagram */}
        <div className="bg-address-bg w-81.5 flex items-center gap-3.5 p-2 h-17 rounded-2xl">
          <svg
            width="40"
            height="40"
            viewBox="0 0 42 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={showSkeleton ? "text-[#E4E4E4]" : "text-viewCard-icon"}
          >
            <path
              d="M20.75 40.75C11.3219 40.75 6.60786 40.75 3.67893 37.8211C0.75 34.8921 0.75 30.1781 0.75 20.75C0.75 11.3219 0.75 6.60786 3.67893 3.67893C6.60786 0.75 11.3219 0.75 20.75 0.75C30.1781 0.75 34.8921 0.75 37.8211 3.67893C40.75 6.60786 40.75 11.3219 40.75 20.75C40.75 30.1781 40.75 34.8921 37.8211 37.8211C34.8921 40.75 30.1781 40.75 20.75 40.75Z"
              strokeWidth="1.5"
              strokeLinejoin="round"
              stroke="currentColor"
            />
            <path
              d="M30.2247 20.7501C30.2247 25.9822 25.9832 30.2237 20.751 30.2237C15.5189 30.2237 11.2773 25.9822 11.2773 20.7501C11.2773 15.5179 15.5189 11.2764 20.751 11.2764C25.9832 11.2764 30.2247 15.5179 30.2247 20.7501Z"
              strokeWidth="1.5"
              stroke="currentColor"
            />
            <path
              d="M32.3438 9.17102L32.3248 9.17102"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="currentColor"
            />
          </svg>

          <div className="flex flex-col gap-1">
            {showSkeleton ? (
              <>
                <span className="block w-28 h-3 rounded-sm bg-[#E4E4E4] animate-pulse" />
                <span className="block w-28 h-3 rounded-sm bg-[#E4E4E4] animate-pulse" />
              </>
            ) : (
              <>
                <h3 className="text-[18px] font-bold text-text-address">
                  {t("map.instagram")}
                </h3>
                <p className="text-[14px] text-text-caption font-bold">
                  https://instagram.com/bahr_ac
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {showSkeleton ? (
        <div className="flex-1 h-full w-200 max-sm:w-88 rounded-3xl bg-[#E4E4E4] animate-pulse" />
      ) : (
        <iframe
          src="https://www.google.com/maps?q=36.597498532082035, 53.06473940298022&z=17&output=embed"
          className="flex-1 h-full w-200 max-sm:w-88 rounded-3xl"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={t("map.mapTitle")}
        />
      )}
    </div>
  );
};

export default Map;
