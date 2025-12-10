"use client";

import { useEffect, useState } from "react";

interface PopupAdProps {
  link: string;
  /** optional: truyền key riêng cho từng bài, vd: `popup-${slug}` */
  storageKey?: string;
}

export default function PopupAd({ link, storageKey }: PopupAdProps) {
  const [open, setOpen] = useState(false);

  // Chỉ check trên client
  useEffect(() => {
    const key = storageKey || `popup_seen:${window.location.pathname}`;
    const seen = window.localStorage.getItem(key);

    // Nếu đã xem → không hiện nữa
    if (seen) return;

    // Chờ 3 giây rồi hiện popup
    const timer = setTimeout(() => {
      setOpen(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, [storageKey]);

  const close = () => {
    const key = storageKey || `popup_seen:${window.location.pathname}`;
    window.localStorage.setItem(key, "1"); // đánh dấu đã xem

    setOpen(false);
    // chuyển sang TikTok Shop, back lại vẫn về đúng trang hiện tại
    window.location.href = link;
  };

  if (!open) return null;

  return (
      <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-lg text-center w-80 shadow-lg">
          <h3 className="text-lg font-semibold mb-2">Quảng cáo</h3>
          <p className="text-gray-600">
            Mua sắm tại TikTok Shop với nhiều ưu đãi hấp dẫn 🎁
          </p>
          <button
              onClick={close}
              className="mt-4 w-full bg-pink-600 text-white py-2 rounded hover:bg-pink-700 transition"
          >
            Đóng và chuyển đến TikTok Shop
          </button>
        </div>
      </div>
  );
}
