import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useQueryClient } from "@tanstack/react-query";
import {
  Bell,
  Check,
  ChevronDown,
  ChevronUp,
  Loader,
  X,
} from "react-feather";
import {
  useNotifications,
  useSeeNotification,
} from "../../core/hooks/notifications/useNotifications";

const dateFormatter = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  year: "numeric",
  month: "long",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

const NotificationBell = () => {
  const { data = [], isLoading, isError, refetch } = useNotifications();
  const seeMutation = useSeeNotification();
  const queryClient = useQueryClient();
  const [isOpen, setIsOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [toast, setToast] = useState(null);
  const [pendingIds, setPendingIds] = useState(() => new Set());
  const [dismissedIds, setDismissedIds] = useState(() => new Set());
  const [errorText, setErrorText] = useState("");
  const panelRef = useRef(null);
  const bellRef = useRef(null);
  const checkedIds = useRef(new Set());
  const initialCheckDone = useRef(false);
  const [panelPosition, setPanelPosition] = useState({ top: 210, left: 90 });

  const positionBelowBell = () => {
    if (!bellRef.current) return;

    const rect = bellRef.current.getBoundingClientRect();
    const header = bellRef.current.closest("header");
    const headerBottom = header?.getBoundingClientRect().bottom ?? rect.bottom;
    const panelWidth = Math.min(390, window.innerWidth - 32);
    const desiredLeft = rect.left - 90;
    const left = Math.max(
      16,
      Math.min(desiredLeft, window.innerWidth - panelWidth - 16)
    );
    const top = Math.max(16, headerBottom + 8);

    setPanelPosition({ top, left });
  };

  const items = useMemo(
    () =>
      (Array.isArray(data) ? data : [])
        .filter((item) => item?.id && item.seen === false && !dismissedIds.has(item.id))
        .sort(
          (a, b) =>
            new Date(b.insertDate || 0) - new Date(a.insertDate || 0)
        ),
    [data, dismissedIds]
  );

 
useEffect(() => {
  if (isLoading || isError || initialCheckDone.current) return;

  initialCheckDone.current = true;

  if (!items.length) return;

  items.forEach((item) => checkedIds.current.add(item.id));

  const userId = items[0]?.userId;
  const sessionKey = `notification-auto-opened-${userId}`;

  if (sessionStorage.getItem(sessionKey) === "true") return;

  sessionStorage.setItem(sessionKey, "true");

  setShowAll(false);
  setErrorText("");
  positionBelowBell();
  setIsOpen(true);
}, [items, isLoading, isError]);


  useEffect(() => {
    if (!initialCheckDone.current || !items.length) return;

    const newItems = items.filter((item) => !checkedIds.current.has(item.id));
    if (!newItems.length) return;

    newItems.forEach((item) => checkedIds.current.add(item.id));
    if (!isOpen) {
      setToast({ count: newItems.length, message: newItems[0].message });
    }
  }, [items, isOpen]);

  useEffect(() => {
    if (!toast) return;
    positionBelowBell();
    const timeout = setTimeout(() => setToast(null), 8000);
    const dismissOnScroll = () => setToast(null);
    window.addEventListener("scroll", dismissOnScroll, true);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener("scroll", dismissOnScroll, true);
    };
  }, [toast]);

  useEffect(() => {
    if (!isOpen) return;

    positionBelowBell();
    const handleWindowResize = () => positionBelowBell();
    const handleScroll = (event) => {
      if (panelRef.current?.contains(event.target)) return;
      setIsOpen(false);
    };
    window.addEventListener("resize", handleWindowResize);
    window.addEventListener("scroll", handleScroll, true);

    const handleOutsideClick = (event) => {
      if (
        !panelRef.current?.contains(event.target) &&
        !bellRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", handleWindowResize);
      window.removeEventListener("scroll", handleScroll, true);
    };
  }, [isOpen]);

  const openPanel = () => {
    setToast(null);
    setErrorText("");
    setShowAll(false);
    positionBelowBell();
    setIsOpen(true);
  };

  const markAsSeen = async (id) => {
    if (pendingIds.has(id)) return;
    setPendingIds((current) => new Set(current).add(id));
    setErrorText("");

    try {
      const result = await seeMutation.mutateAsync(id);
      if (result?.success === false) {
        throw new Error(result.message || "ثبت مشاهده اعلان انجام نشد.");
      }
      setDismissedIds((current) => new Set(current).add(id));
      queryClient.setQueryData(["unseenNotifications"], (current) =>
        Array.isArray(current) ? current.filter((item) => item?.id !== id) : current
      );
    } catch (error) {
      setErrorText(
        error?.response?.data?.message ||
          error?.message ||
          "ثبت مشاهده اعلان انجام نشد. دوباره تلاش کن."
      );
    } finally {
      setPendingIds((current) => {
        const next = new Set(current);
        next.delete(id);
        return next;
      });
    }
  };

  const visibleItems = showAll ? items : items.slice(0, 5);

  return (
    <div className="relative flex shrink-0 items-center">
      <button
        ref={bellRef}
        type="button"
        onClick={() => (isOpen ? setIsOpen(false) : openPanel())}
        aria-label={`اعلان‌ها، ${items.length} اعلان دیده‌نشده`}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className="relative flex h-8 w-8 items-center justify-center rounded-full transition-opacity hover:opacity-70 min-[1800px]:h-12 min-[1800px]:w-12"
      >
      
<Bell
  size={24}
  strokeWidth={1.7}
  className="text-black dark:text-white"
  aria-hidden="true"
/>

        {items.length > 0 && (
          <span className="absolute -right-2 -top-2 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-danger-default px-1 text-[11px] font-bold text-white">
            {items.length > 99 ? "99+" : items.length}
          </span>
        )}
      </button>

      {toast && !isOpen && createPortal(
        <div
          dir="rtl"
          role="status"
          style={panelPosition}
          className="fixed z-[1100] w-[calc(100vw-32px)] max-w-[350px] rounded-2xl border border-rectangle-border bg-header-background p-4 text-header-text shadow-xl"
        >
          <div className="flex items-start gap-3">
            <span className="rounded-full bg-primary-default/10 p-2 text-primary-default">
              <Bell size={20} strokeWidth={0.75} className="text-text" />
            </span>
            <div className="min-w-0 flex-1 text-right">
              <p className="text-sm font-bold">
                {toast.count.toLocaleString("fa-IR")} اعلان جدید داری
              </p>
              <p className="mt-1 line-clamp-2 text-xs leading-6 opacity-70">
                {toast.message}
              </p>
            </div>
            <button
              type="button"
              aria-label="بستن پیام اعلان"
              onClick={() => setToast(null)}
              className="rounded-full p-1 hover:opacity-60"
            >
              <X size={17} />
            </button>
          </div>
          <button
            type="button"
            onClick={openPanel}
            className="mt-3 w-full rounded-xl bg-primary-default px-4 py-2 text-sm font-medium text-white hover:opacity-90"
          >
            مشاهده اعلان‌ها
          </button>
        </div>,
        document.body
      )}

      {isOpen && createPortal(
        <section
          ref={panelRef}
          dir="rtl"
          role="dialog"
          aria-label="اعلان‌های من"
          style={panelPosition}
          className="fixed z-[1100] flex w-[calc(100vw-32px)] max-w-[390px] flex-col overflow-hidden rounded-2xl border border-rectangle-border bg-header-background text-header-text shadow-xl"
        >
          <div className="flex items-center justify-between border-b border-rectangle-border px-4 py-3">
            <div className="flex items-center gap-2">
              <Bell size={18} />
              <div>
                <h2 className="text-sm font-bold">اعلان‌های من</h2>
                <p className="mt-0.5 text-[11px] opacity-60">
                  {items.length.toLocaleString("fa-IR")} اعلان خوانده‌نشده
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="بستن پنل اعلان‌ها"
              className="rounded-full p-2 hover:opacity-60"
            >
              <X size={17} />
            </button>
          </div>

        
<div
  className="max-h-[min(60vh,470px)] overflow-y-auto px-4
  [scrollbar-width:thin]
  [scrollbar-color:#C4C4C4_transparent]
  dark:[scrollbar-color:#555555_transparent]
  [&::-webkit-scrollbar]:w-[6px]
  [&::-webkit-scrollbar-track]:bg-transparent
  [&::-webkit-scrollbar-thumb]:rounded-full
  [&::-webkit-scrollbar-thumb]:bg-[#C4C4C4]
  dark:[&::-webkit-scrollbar-thumb]:bg-[#555555]"
>

            {isLoading ? (
              <div className="flex items-center justify-center gap-2 py-8 text-xs opacity-70">
                <Loader size={16} className="animate-spin" />
                در حال دریافت اعلان‌ها...
              </div>
            ) : isError ? (
              <div className="py-7 text-center text-xs">
                <p>دریافت اعلان‌ها ناموفق بود.</p>
                <button
                  type="button"
                  onClick={() => refetch()}
                  className="mt-3 rounded-xl bg-primary-default px-4 py-2 text-white"
                >
                  تلاش مجدد
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-col items-center gap-2 py-9 text-sm opacity-70">
                <Check size={23} />
                همه اعلان‌ها رو دیدی!
              </div>
            ) : (
              <>
                <div className="divide-y divide-rectangle-border">
                  {visibleItems.map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => markAsSeen(item.id)}
                      disabled={pendingIds.has(item.id)}
                      title="برای علامت‌زدن به‌عنوان دیده‌شده کلیک کن"
                      className="flex w-full items-start gap-2.5 py-3 text-right transition-colors hover:bg-black/5 dark:hover:bg-white/5 disabled:cursor-wait"
                    >
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary-default" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs leading-6">{item.message}</span>
                        <span className="mt-1 block text-[11px] opacity-55">
                          {item.insertDate &&
                          !Number.isNaN(new Date(item.insertDate).getTime())
                            ? dateFormatter.format(new Date(item.insertDate))
                            : ""}
                        </span>
                      </span>
                      {pendingIds.has(item.id) && (
                        <Loader size={15} className="mt-1 animate-spin" />
                      )}
                    </button>
                  ))}
                </div>
                {items.length > 5 && (
                  <button
                    type="button"
                    onClick={() => setShowAll((value) => !value)}
                    className="flex w-full items-center justify-center gap-2 py-3 text-xs font-medium text-primary-default hover:opacity-70"
                  >
                    {showAll ? (
                      <>
                        نمایش کمتر <ChevronUp size={15} />
                      </>
                    ) : (
                      <>
                        مشاهده {items.length - 5} اعلان دیگر
                        <ChevronDown size={15} />
                      </>
                    )}
                  </button>
                )}
              </>
            )}
            {errorText && (
              <p role="alert" className="pb-3 text-xs text-danger-default">
                {errorText}
              </p>
            )}
          </div>
        </section>,
        document.body
      )}
    </div>
  );
};

export default NotificationBell;
