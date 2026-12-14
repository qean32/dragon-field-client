import * as React from 'react';
import { cn } from '@/lib/func';

interface Props {
    title: string;
    children: React.ReactNode;
    className?: string;
}

export const Slider = ({ title, children, className }: Props) => {
    const sliderRef = React.useRef<HTMLDivElement>(null);
    const [canLeft, setCanLeft] = React.useState(false);
    const [canRight, setCanRight] = React.useState(false);
    const titleId = React.useId();

    const updateArrows = React.useCallback(() => {
        const el = sliderRef.current;
        if (!el) return;
        const { scrollLeft, scrollWidth, clientWidth } = el;
        setCanLeft(scrollLeft > 1);
        setCanRight(scrollLeft + clientWidth < scrollWidth - 1);
    }, []);

    React.useEffect(() => {
        const el = sliderRef.current;
        if (!el) return;

        updateArrows();
        el.addEventListener('scroll', updateArrows, { passive: true });

        const ro = new ResizeObserver(updateArrows);
        ro.observe(el);
        const mo = new MutationObserver(updateArrows);
        mo.observe(el, { childList: true, subtree: true });

        return () => {
            el.removeEventListener('scroll', updateArrows);
            ro.disconnect();
            mo.disconnect();
        };
    }, [updateArrows]);

    const scroll = React.useCallback((direction: 'left' | 'right') => {
        const el = sliderRef.current;
        if (!el) return;
        const scrollAmount = el.clientWidth * 0.8;
        el.scrollBy({
            left: direction === 'left' ? -scrollAmount : scrollAmount,
            behavior: 'smooth',
        });
    }, []);

    const showArrows = canLeft || canRight;

    return (
        <section
            aria-labelledby={titleId}
            className={cn('mt-4 w-full min-w-0', className)}
        >
            <div className="mb-4 flex items-center justify-between gap-4">
                <h2
                    id={titleId}
                    className="text-lg font-bold text-platinum sm:text-xl"
                >
                    {title}
                </h2>

                {showArrows && (
                    <div className="flex shrink-0 gap-2">
                        <button
                            type="button"
                            onClick={() => scroll('left')}
                            aria-label="Прокрутить назад"
                            disabled={!canLeft}
                            className={cn(
                                'flex h-9 w-9 items-center justify-center rounded-full border border-smoke-border bg-dark-card text-smoke transition-colors hover:bg-dark-hover',
                                'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-platinum',
                                'disabled:pointer-events-none disabled:opacity-40',
                            )}
                        >
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M15 18l-6-6 6-6" />
                            </svg>
                        </button>
                        <button
                            type="button"
                            onClick={() => scroll('right')}
                            aria-label="Прокрутить вперёд"
                            disabled={!canRight}
                            className={cn(
                                'flex h-9 w-9 items-center justify-center rounded-full border border-smoke-border bg-dark-card text-smoke transition-colors hover:bg-dark-hover',
                                'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-platinum',
                                'disabled:pointer-events-none disabled:opacity-40',
                            )}
                        >
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>

            <div
                ref={sliderRef}
                className="flex w-full max-w-full snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
                {children}
            </div>
        </section>
    );
};
