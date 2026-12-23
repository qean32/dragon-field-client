import { cn } from '@/lib/func';

interface Props {
    className?: string;
}

export const Background = ({ className }: Props) => (
    <div
        className={cn(
            'pointer-events-none absolute inset-0 z-0 overflow-hidden',
            className,
        )}
        aria-hidden="true"
    >
        {/* Свечение */}
        <div
            className="absolute left-1/2 top-0 h-150 w-150 -translate-x-1/2 rounded-full bg-dragon-magic/15 blur-[120px]"
            aria-hidden="true"
        />

        {/* Дракон */}
        <svg
            className="absolute right-[10%] top-[15%] h-auto w-[45%] max-w-130 opacity-80"
            viewBox="0 0 800 600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <defs>
                <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8B1A1A" />
                    <stop offset="100%" stopColor="#5A0F0F" />
                </linearGradient>
            </defs>

            {/* Тело, шея, голова */}
            <path
                fill="url(#bodyGrad)"
                d="M 520 250 C 560 210, 600 180, 630 160 C 650 145, 670 140, 690 150 C 705 158, 715 172, 712 188 C 710 200, 700 210, 690 214 C 705 220, 718 232, 720 246 C 722 260, 712 272, 698 276 C 685 280, 672 274, 662 266 C 640 250, 620 240, 600 238 C 570 236, 540 250, 520 270 Z"
            />

            {/* Рога */}
            <path
                fill="#5A0F0F"
                d="M 670 150 C 660 120, 645 100, 625 88 C 640 105, 650 125, 655 150 Z"
            />
            <path
                fill="#5A0F0F"
                d="M 690 148 C 685 122, 675 105, 658 96 C 670 110, 678 128, 682 148 Z"
            />

            {/* Ухо */}
            <path
                fill="#6B1212"
                d="M 660 210 C 640 200, 622 195, 610 196 C 625 205, 640 214, 655 220 Z"
            />

            {/* Крыло */}
            <path
                fill="#7A1414"
                d="M 520 250 C 470 190, 390 150, 300 160 C 220 168, 150 210, 110 280 C 150 260, 190 250, 230 250 C 220 290, 210 330, 215 370 C 240 330, 270 300, 305 285 C 300 320, 300 355, 310 390 C 340 340, 380 300, 430 280 C 460 270, 490 265, 520 270 Z"
            />

            {/* Лапы */}
            <path
                fill="#6B1212"
                d="M 540 268 C 548 285, 555 300, 560 315 C 556 320, 548 322, 540 318 C 548 330, 552 342, 548 352 C 540 344, 534 334, 532 322 C 528 310, 526 295, 528 280 Z"
            />
            <path
                fill="#6B1212"
                d="M 575 262 C 582 280, 588 296, 592 312 C 588 318, 580 320, 572 316 C 580 328, 584 340, 580 350 C 572 342, 566 332, 564 320 C 560 306, 558 290, 560 276 Z"
            />

            {/* Хвост */}
            <path
                fill="#7A1414"
                d="M 520 270 C 470 300, 420 350, 380 410 C 350 455, 320 500, 280 540 C 300 520, 320 500, 340 485 C 350 500, 360 515, 365 530 C 380 505, 400 480, 420 460 C 460 420, 500 370, 540 320 Z"
            />

            {/* Шипы на спине */}
            <path fill="#5A0F0F" d="M 500 240 L 490 220 L 515 235 Z" />
            <path fill="#5A0F0F" d="M 470 228 L 458 208 L 484 224 Z" />
            <path fill="#5A0F0F" d="M 438 220 L 425 200 L 452 218 Z" />
        </svg>
    </div>
);
