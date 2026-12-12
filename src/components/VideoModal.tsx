"use client";

import { useEffect, useRef } from "react";

type VideoModalProps = {
    open: boolean;
    onClose: () => void;
    src: string;
    title: string;
};

export default function VideoModal({ open, onClose, src, title }: VideoModalProps) {
    const dialogRef = useRef<HTMLDialogElement | null>(null);

    // Sync the open state with the native dialog
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    // Lock background scroll while open
    useEffect(() => {
        if (!open) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = previous;
        };
    }, [open]);

    return (
        <dialog
            ref={dialogRef}
            onClose={onClose} // fires on Esc and on dialog.close()
            onClick={(e) => {
                // Only the empty area around the video is the dialog itself
                if (e.target === e.currentTarget) onClose();
            }}
            aria-label={`${title} demo video`}
            className="fixed inset-0 m-0 h-full w-full max-h-none max-w-none bg-transparent p-4 sm:p-10
                        open:flex items-center justify-center
                        backdrop:bg-black/60 backdrop:backdrop-blur-md"
        >
            {/* Only mount the video while open so it stops when closed */}
            {open && (
                <>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close video"
                        className="absolute right-4 top-4 sm:right-6 sm:top-6 flex h-10 w-10 items-center justify-center pt-0.5
                                    rounded-full bg-white/10 text-2xl leading-none text-white
                                    hover:bg-white/25 duration-100 cursor-pointer"
                    >
                        &times;
                    </button>

                    <div className="overflow-hidden rounded-2xl shadow-2xl">
                        <video
                            src={src}
                            autoPlay
                            loop
                            muted
                            playsInline
                            controls
                            className="block scale-[1.01] max-h-[90dvh] max-w-[90vw]"
                        />
                    </div>
                </>
            )}
        </dialog>
    );
}
