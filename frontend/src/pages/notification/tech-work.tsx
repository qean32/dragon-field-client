import * as React from 'react';
import { LogoIcon } from '@/assets/icon';
import { cn } from '@/lib/func';

interface Props {
    className?: string;
}

export const TechWork = ({ className }: Props) => {
    React.useEffect(() => {
        const prev = document.title;
        document.title = 'Тех. перерыв';
        return () => {
            document.title = prev;
        };
    }, []);

    return (
        <main
            className={cn(
                'fixed inset-0 flex items-center justify-center',
                className,
            )}
        >
            <div className="flex flex-col items-center text-center">
                <h1 className="text-3xl uppercase">Технический перерыв!</h1>
                <LogoIcon aria-hidden="true" className="my-2" />
                <p className="mt-3">Сайт проходит техобслуживание</p>
                <p className="mt-1 text-sm">
                    А как часто <span className="text-2xl text-dragon">вы</span> играете в D&amp;D?
                </p>
            </div>
        </main>
    );
};
