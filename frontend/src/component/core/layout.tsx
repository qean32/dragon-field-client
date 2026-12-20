import type { ReactNode } from "react";
import { BreadCrumbs } from "@/component/ui";

type BreadcrumbItem = {
    label: string;
    href?: string;
};

type LayoutProps = {
    children: ReactNode;
    breadcrumbs?: BreadcrumbItem[];
    maxWidth?: string;
};

export const Layout = ({
    children,
    breadcrumbs,
    maxWidth = "max-w-[1600px]",
}: LayoutProps) => (
    <div
        className="min-h-dvh bg-dark p-4 font-sans text-smoke sm:p-6 lg:p-8 2xl:p-10 sm:pl-20"
        style={{ paddingTop: 20 }}
    >
        {/* <Background /> */}
        <div className={`mx-auto flex w-full flex-col gap-8 ${maxWidth}`}>
            {breadcrumbs && breadcrumbs.length > 0 && (
                <BreadCrumbs items={breadcrumbs} />
            )}
            {children}
        </div>
    </div>
);
