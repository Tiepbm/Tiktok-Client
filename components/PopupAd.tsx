"use client";

import { useEffect, useState } from "react";

interface PopupAdProps {
  link: string;
  /** Nên truyền theo slug: popup-article-<slug> */
  storageKey?: string;
}

export default function PopupAd({ link, storageKey }: PopupAdProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const pathname = window.location.pathname;
    const baseKey = storageKey || `popup_article_${pathname}`;
    const today = new Date().toISOString().slice(0, 10); // yyyy-mm-dd

    const lastShown = window.localStorage.getItem(baseKey);

    // Nếu hôm nay đã hiện popup cho bài này rồi → thôi, không hiện nữa
    if (lastShown === today) return;

    // Chờ 3s rồi mới hiện
    const timer = setTimeout(() => {
      setOpen(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, [storageKey]);

  const close = () => {
    const pathname = window.location.pathname;
    const baseKey = storageKey || `popup_article_${pathname}`;
    const today = new Date().toISOString().slice(0, 10);

    // Đánh dấu: bài này đã hiện popup trong ngày hôm nay
    window.localStorage.setItem(baseKey, today);

    setOpen(false);

    // chuyển sang TikTok Shop
    window.location.href = link;
  };

  if (!open) return null;

  return (
      <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-lg text-center w-80 shadow-lg animate-fadeIn">
          <h3 className="text-lg font-semibold mb-2">Quảng cáo</h3>
          <p className="text-gray-600">
            Mua sắm tại TikTok Shop với ưu đãi hấp dẫn 🎁
          </p>
          <button
              onClick={close}
              className="mt-4 w-full bg-pink-600 text-white py-2 rounded hover:bg-pink-700 transition"
          >
            Đóng & xem ưu đãi
          </button>
        </div>
      </div>
  );
}
