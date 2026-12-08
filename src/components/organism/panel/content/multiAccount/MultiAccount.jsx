
import { useState } from "react";
import { useTranslation } from "react-i18next";

import useMyAccounts from "../../../../../core/hooks/useMyAccounts";
import useAddAccount from "../../../../../core/hooks/useAddAccount";
import useActiveAccount from "../../../../../core/hooks/useActiveAccount";
import useRemoveAccount from "../../../../../core/hooks/useRemoveAccount";

const formatDate = (date, language) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString(
        language.startsWith("fa") ? "fa-IR" : "en-US",
        {
            year: "numeric",
            month: "long",
            day: "numeric",
        }
    );
};

const AccountAvatar = () => {
    return (
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-white bg-primary-default/15">
            <svg
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-primary-default"
            >
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="12" cy="12" r="2" />
                <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
            </svg>
        </div>
    );
};

const MultiAccount = () => {
    const { t, i18n } = useTranslation("panelContent");

    const {
        data,
        isLoading,
        isError,
    } = useMyAccounts();

    const addAccountMutation = useAddAccount();
    const activeAccountMutation = useActiveAccount();
    const removeAccountMutation = useRemoveAccount();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [isActionModalOpen, setIsActionModalOpen] = useState(false);
    const [selectedAccount, setSelectedAccount] = useState(null);
    const [actionType, setActionType] = useState(null);

    const accounts = data?.accounts || [];
    const activeId = data?.activeId;

    const language = i18n.resolvedLanguage || i18n.language;
    const direction = i18n.dir(language);
    const isRTL = direction === "rtl";

    const translate = (key, fallback) =>
        t(`content.multiAccount.${key}`, {
            defaultValue: fallback,
        });

    const closeModal = () => {
        if (addAccountMutation.isPending) return;

        setIsModalOpen(false);
        setEmail("");
        setPassword("");
        setRememberMe(false);
        addAccountMutation.reset();
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const values = {
            phoneOrGmail: email.trim(),
            password,
            rememberMe,
        };

        addAccountMutation.mutate(values, {
            onSuccess: () => {
                setIsModalOpen(false);
                setEmail("");
                setPassword("");
                setRememberMe(false);
            },
        });
    };

    const openActionModal = (account, type) => {
        setSelectedAccount(account);
        setActionType(type);
        setIsActionModalOpen(true);

        activeAccountMutation.reset();
        removeAccountMutation.reset();
    };

    const closeActionModal = () => {
        if (
            activeAccountMutation.isPending ||
            removeAccountMutation.isPending
        ) {
            return;
        }

        setIsActionModalOpen(false);
        setSelectedAccount(null);
        setActionType(null);

        activeAccountMutation.reset();
        removeAccountMutation.reset();
    };

    const confirmAccountAction = () => {
        if (!selectedAccount) return;

        if (actionType === "activate") {
            activeAccountMutation.mutate(selectedAccount.id, {
                onSuccess: () => {
                    setIsActionModalOpen(false);
                    setSelectedAccount(null);
                    setActionType(null);
                },
            });
        }

        if (actionType === "delete") {
            removeAccountMutation.mutate(selectedAccount.id, {
                onSuccess: () => {
                    setIsActionModalOpen(false);
                    setSelectedAccount(null);
                    setActionType(null);
                },
            });
        }
    };

    const addErrorMessage =
        addAccountMutation.error?.response?.data?.message ||
        addAccountMutation.error?.response?.data?.errors?.[0] ||
        translate(
            "modal.addError",
            "افزودن حساب با خطا مواجه شد. لطفاً دوباره تلاش کنید."
        );

    const activeErrorMessage =
        activeAccountMutation.error?.response?.data?.message ||
        translate("activateError", "فعال‌سازی حساب با خطا مواجه شد.");

    const removeErrorMessage =
        removeAccountMutation.error?.response?.data?.message ||
        translate("deleteError", "حذف حساب با خطا مواجه شد.");

    const isActionPending =
        activeAccountMutation.isPending ||
        removeAccountMutation.isPending;

    return (
        <section dir={direction} className="w-full min-w-0">
            <div className="w-full bg-form-background rounded-2xl p-4 sm:p-6 min-h-[480px]">
                <div className="flex justify-end mb-6">
                    <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="h-10 px-5 flex items-center gap-2 rounded-lg bg-primary-default text-white text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer"
                    >
                        <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        >
                            <path d="M12 5v14M5 12h14" />
                        </svg>

                        {translate("addAccount", "افزودن حساب")}
                    </button>
                </div>

                <div className="w-full overflow-x-auto">
                    <div className="min-w-[700px]">
                        <div className="grid grid-cols-[0.5fr_0.8fr_2fr_1.5fr_1fr_1fr] items-center gap-3 px-5 py-3 bg-layout-background rounded-t-xl text-xs font-semibold text-form-text-caption">
                            <span className="text-center">
                                {translate("columns.number", "شماره")}
                            </span>

                            <span className="text-center">
                                {translate("columns.image", "تصویر")}
                            </span>

                            <span className="text-center">
                                {translate("columns.name", "نام و نام خانوادگی")}
                            </span>

                            <span className="text-center">
                                {translate("columns.date", "تاریخ ثبت")}
                            </span>

                            <span className="text-center">
                                {translate("columns.status", "وضعیت")}
                            </span>

                            <span className="text-center">
                                {translate("columns.actions", "عملیات")}
                            </span>
                        </div>

                        <div className="flex flex-col">
                            {isLoading ? (
                                <div className="py-10 text-center text-sm text-form-text-caption">
                                    {translate("loading", "در حال دریافت اطلاعات...")}
                                </div>
                            ) : isError ? (
                                <div className="py-10 text-center text-sm text-danger-default">
                                    {translate(
                                        "error",
                                        "دریافت اطلاعات حساب‌ها با خطا مواجه شد."
                                    )}
                                </div>
                            ) : accounts.length === 0 ? (
                                <div className="py-10 text-center text-sm text-form-text-caption">
                                    {translate("empty", "حسابی برای نمایش وجود ندارد.")}
                                </div>
                            ) : (
                                accounts.map((account) => {
                                    const isActive = account.id === activeId;

                                    const fullName = `${account.fName || ""} ${
                                        account.lName || ""
                                    }`.trim();

                                    return (
                                        <div
                                            key={account.id}
                                            className={`grid grid-cols-[0.5fr_0.8fr_2fr_1.5fr_1fr_1fr] items-center gap-3 min-h-[58px] px-5 py-3 rounded-b-xl shadow-sm transition-colors ${
                                                isActive
                                                    ? "bg-[#9DE4F0] text-gray-800"
                                                    : "bg-form-background text-text border border-black/10 dark:border-white/10"
                                            }`}
                                        >
                                            <span className="text-center text-xs font-medium">
                                                {account.id.toLocaleString(
                                                    language.startsWith("fa")
                                                        ? "fa-IR"
                                                        : "en-US"
                                                )}
                                            </span>

                                            <div className="flex justify-center">
                                                {account.currentPictureAddress ? (
                                                    <img
                                                        src={account.currentPictureAddress}
                                                        alt={fullName}
                                                        className="w-9 h-9 rounded-full object-cover"
                                                    />
                                                ) : (
                                                    <AccountAvatar />
                                                )}
                                            </div>

                                            <span className="text-center text-xs font-medium truncate">
                                                {fullName || "—"}
                                            </span>

                                            <span className="text-center text-xs whitespace-nowrap">
                                                {formatDate(account.insertDate, language)}
                                            </span>

                                            <div className="flex justify-center">
                                                {isActive && (
                                                    <span className="px-3 py-1 rounded-full bg-white/80 text-green-700 text-[10px] font-semibold whitespace-nowrap">
                                                        {translate("active", "فعال")}
                                                    </span>
                                                )}
                                            </div>

                                            <div className="flex items-center justify-center gap-3">
                                                {!isActive && (
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            openActionModal(account, "activate")
                                                        }
                                                        disabled={isActionPending}
                                                        title={translate("activate", "فعال‌سازی")}
                                                        className="text-green-600 hover:text-green-700 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                                                    >
                                                        <svg
                                                            width="19"
                                                            height="19"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="1.8"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        >
                                                            <path d="M20 6 9 17l-5-5" />
                                                            <circle cx="12" cy="12" r="10" />
                                                        </svg>
                                                    </button>
                                                )}

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        openActionModal(account, "delete")
                                                    }
                                                    disabled={isActionPending}
                                                    title={translate("delete", "حذف")}
                                                    className="text-red-500 hover:text-red-600 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                                                >
                                                    <svg
                                                        width="19"
                                                        height="19"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="1.8"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    >
                                                        <path d="M3 6h18" />
                                                        <path d="M8 6V4h8v2" />
                                                        <path d="m19 6-1 14H6L5 6" />
                                                        <path d="M10 11v5M14 11v5" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {isModalOpen && (
                <div
                    onClick={closeModal}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
                >
                    <div
                        dir={direction}
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-md rounded-2xl bg-form-background p-6 sm:p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-200"
                    >
                        <button
                            type="button"
                            onClick={closeModal}
                            disabled={addAccountMutation.isPending}
                            aria-label={translate("close", "بستن")}
                            className={`absolute top-5 ${
                                isRTL ? "left-5" : "right-5"
                            } text-form-text-caption hover:text-text transition-colors cursor-pointer disabled:opacity-40`}
                        >
                            <svg
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            >
                                <path d="M18 6 6 18M6 6l12 12" />
                            </svg>
                        </button>

                        <div className="text-center mb-7">
                            <div className="flex justify-center mb-5">
                                <div className="w-16 h-16 rounded-2xl bg-primary-default/10 flex items-center justify-center">
                                    <svg
                                        width="34"
                                        height="34"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        className="text-primary-default"
                                    >
                                        <circle cx="12" cy="8" r="4" />
                                        <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                                        <path d="M19 8v6M16 11h6" />
                                    </svg>
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-text">
                                {translate("modal.title", "افزودن حساب")}
                            </h3>

                            <p className="mt-2 text-sm text-form-text-caption">
                                {translate(
                                    "modal.description",
                                    "اطلاعات حساب جدید خود را وارد کنید."
                                )}
                            </p>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="flex flex-col gap-5"
                        >
                            <div>
                                <label className="block mb-2 text-sm font-medium text-text">
                                    {translate("modal.email", "ایمیل یا شماره موبایل")}
                                </label>

                                <input
                                    type="text"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        addAccountMutation.reset();
                                    }}
                                    required
                                    disabled={addAccountMutation.isPending}
                                    placeholder={translate(
                                        "modal.emailPlaceholder",
                                        "ایمیل یا شماره موبایل خود را وارد کنید"
                                    )}
                                    className="w-full h-12 rounded-xl border border-black/10 dark:border-white/10 bg-layout-background px-4 text-sm text-text placeholder:text-form-text-caption outline-none transition focus:border-primary-default disabled:opacity-60"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 text-sm font-medium text-text">
                                    {translate("modal.password", "رمز عبور")}
                                </label>

                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        addAccountMutation.reset();
                                    }}
                                    required
                                    disabled={addAccountMutation.isPending}
                                    placeholder={translate(
                                        "modal.passwordPlaceholder",
                                        "رمز عبور خود را وارد کنید"
                                    )}
                                    className="w-full h-12 rounded-xl border border-black/10 dark:border-white/10 bg-layout-background px-4 text-sm text-text placeholder:text-form-text-caption outline-none transition focus:border-primary-default disabled:opacity-60"
                                />
                            </div>

                            <label className="flex items-center gap-2 text-sm text-text cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    disabled={addAccountMutation.isPending}
                                    className="w-4 h-4 accent-primary-default cursor-pointer"
                                />

                                {translate("modal.rememberMe", "مرا به خاطر بسپار")}
                            </label>

                            {addAccountMutation.isError && (
                                <p className="text-sm text-red-500 text-center">
                                    {addErrorMessage}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={addAccountMutation.isPending}
                                className="w-full h-12 rounded-xl bg-primary-default text-white text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {addAccountMutation.isPending
                                    ? translate("modal.submitting", "در حال افزودن...")
                                    : translate("modal.submit", "افزودن حساب")}
                            </button>
                        </form>

                        <p className="mt-6 text-center text-sm text-form-text-caption">
                            {translate("modal.noAccount", "حساب کاربری ندارید؟")}

                            <button
                                type="button"
                                className="mr-1 text-primary-default font-semibold hover:underline cursor-pointer"
                            >
                                {translate("modal.register", "ثبت‌نام کنید")}
                            </button>
                        </p>
                    </div>
                </div>
            )}

            {isActionModalOpen && selectedAccount && (
                <div
                    onClick={closeActionModal}
                    className="fixed inset-0 z-[110] flex items-center justify-center bg-black/40 p-4"
                >
                    <div
                        dir={direction}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-sm rounded-2xl bg-form-background p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200"
                    >
                        <div className="flex justify-center mb-5">
                            <div
                                className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                                    actionType === "delete"
                                        ? "bg-red-100"
                                        : "bg-green-100"
                                }`}
                            >
                                {actionType === "delete" ? (
                                    <svg
                                        width="30"
                                        height="30"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="text-red-500"
                                    >
                                        <path d="M3 6h18" />
                                        <path d="M8 6V4h8v2" />
                                        <path d="m19 6-1 14H6L5 6" />
                                        <path d="M10 11v5M14 11v5" />
                                    </svg>
                                ) : (
                                    <svg
                                        width="30"
                                        height="30"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="text-green-600"
                                    >
                                        <path d="M20 6 9 17l-5-5" />
                                        <circle cx="12" cy="12" r="10" />
                                    </svg>
                                )}
                            </div>
                        </div>

                        <div className="text-center mb-7">
                            <h3 className="text-lg font-bold text-text">
                                {actionType === "delete"
                                    ? translate("deleteModal.title", "حذف حساب")
                                    : translate("activateModal.title", "فعال‌سازی حساب")}
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-form-text-caption">
                                {actionType === "delete"
                                    ? translate(
                                        "deleteModal.description",
                                        "آیا از حذف این حساب اطمینان دارید؟ این عملیات قابل بازگشت نیست."
                                    )
                                    : translate(
                                        "activateModal.description",
                                        "آیا می‌خواهید این حساب را به عنوان حساب فعال انتخاب کنید؟"
                                    )}
                            </p>
                        </div>

                        {actionType === "delete" && removeAccountMutation.isError && (
                            <p className="mb-4 text-center text-sm text-red-500">
                                {removeErrorMessage}
                            </p>
                        )}

                        {actionType === "activate" && activeAccountMutation.isError && (
                            <p className="mb-4 text-center text-sm text-green-700">
                                {activeErrorMessage}
                            </p>
                        )}

                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={closeActionModal}
                                disabled={isActionPending}
                                className="flex-1 h-11 rounded-xl border border-black/10 dark:border-white/10 text-text text-sm font-medium hover:bg-layout-background transition-colors disabled:opacity-50"
                            >
                                {translate("cancel", "انصراف")}
                            </button>

                            <button
                                type="button"
                                onClick={confirmAccountAction}
                                disabled={isActionPending}
                                className={`flex-1 h-11 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50 ${
                                    actionType === "delete"
                                        ? "bg-red-100 text-red-700 hover:bg-red-200"
                                        : "bg-green-100 text-green-700 hover:bg-green-200"
                                }`}
                            >
                                {actionType === "delete"
                                    ? removeAccountMutation.isPending
                                        ? translate("deleteModal.loading", "در حال حذف...")
                                        : translate("deleteModal.confirm", "حذف حساب")
                                    : activeAccountMutation.isPending
                                        ? translate("activateModal.loading", "در حال فعال‌سازی...")
                                        : translate("activateModal.confirm", "فعال‌سازی حساب")}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default MultiAccount;
