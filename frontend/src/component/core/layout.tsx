import type { ReactNode } from "react";
import { BreadCrumbs } from "@/component/ui";
import { cn } from "@/lib/func";

type BreadcrumbItem = {
    label: string;
    href?: string;
};

type LayoutProps = {
    children: ReactNode;
    breadcrumbs?: BreadcrumbItem[];
    maxWidth?: string;
    className?: string
};

export const Layout = ({
    children,
    breadcrumbs,
    maxWidth = "max-w-[1600px]",
    className
}: LayoutProps) => (
    <div
        className={cn("min-h-dvh bg-dark p-4 font-sans text-smoke sm:px-6 lg:px-8 2xl:px-10 sm:pl-20", className)}
    >
        <div className={`mx-auto flex w-full flex-col gap-8 ${maxWidth}`}>
            {breadcrumbs && breadcrumbs.length > 0 && (
                <BreadCrumbs items={breadcrumbs} />
            )}
            {children}
        </div>
    </div>
);
