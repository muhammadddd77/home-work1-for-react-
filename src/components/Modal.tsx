"use client";

import T from "@/i18n/T";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

const Modal = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!dialog.current?.open) {
      dialog.current?.showModal();
    }
  }, []);

  return (
    <dialog ref={dialog} onClose={() => router.back()} className="modal">
      <button onClick={() => router.back()} className="tag mb-4 ml-auto block">
        <T>Close ✕</T>
      </button>
      {children}
    </dialog>
  );
};

export default Modal;
