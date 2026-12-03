import { useEffect, useRef, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface Props {
    images: string[];
    index: number;
    name: string;
    onChange: (index: number) => void;
    onClose: () => void;
}

const buttonClass =
    "flex items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:bg-primary";

export default function ImageModal({ images, index, name, onChange, onClose }: Props) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        // <html> is the scroll container here, so lock it instead of <body>
        const root = document.documentElement;
        const previousOverflow = root.style.overflow;
        root.style.overflow = "hidden";
        dialog.showModal();

        return () => {
            dialog.close();
            root.style.overflow = previousOverflow;
        };
    }, []);

    const showPrevious = () => onChange((index - 1 + images.length) % images.length);
    const showNext = () => onChange((index + 1) % images.length);

    const handleKeyDown = (e: KeyboardEvent) => {
        if (images.length <= 1) return;
        if (e.key === "ArrowLeft") showPrevious();
        if (e.key === "ArrowRight") showNext();
    };

    // Portal to <body> so the card's hover and reveal transforms don't affect the popup
    return createPortal(
        <dialog
            ref={dialogRef}
            aria-label={`${name} screenshots`}
            onCancel={(e) => { e.preventDefault(); onClose(); }}
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
            onKeyDown={handleKeyDown}
            className="animate-fade-in fixed inset-0 m-0 flex h-full max-h-none w-full max-w-none items-center justify-center border-0 bg-black/85 p-3 backdrop-blur-sm sm:p-8"
        >
            <div className="flex w-full max-w-6xl flex-col gap-3">
                <div className="flex items-center justify-between gap-4">
                    <p className="text-sm font-semibold text-white sm:text-base">
                        {name}
                        <span className="ml-2 font-normal text-white/60">
                            {index + 1} / {images.length}
                        </span>
                    </p>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        autoFocus
                        className={`${buttonClass} h-10 w-10 shrink-0`}
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="relative">
                    <img
                        src={images[index]}
                        alt={`${name} screenshot ${index + 1}`}
                        className="mx-auto max-h-[75vh] w-full rounded-xl object-contain"
                    />

                    {images.length > 1 && (
                        <>
                            <button
                                type="button"
                                onClick={showPrevious}
                                aria-label="Previous image"
                                className={`${buttonClass} absolute left-2 top-1/2 h-9 w-9 -translate-y-1/2 sm:h-11 sm:w-11`}
                            >
                                <ChevronLeft className="h-5 w-5" />
                            </button>
                            <button
                                type="button"
                                onClick={showNext}
                                aria-label="Next image"
                                className={`${buttonClass} absolute right-2 top-1/2 h-9 w-9 -translate-y-1/2 sm:h-11 sm:w-11`}
                            >
                                <ChevronRight className="h-5 w-5" />
                            </button>
                        </>
                    )}
                </div>
            </div>
        </dialog>,
        document.body,
    );
}
