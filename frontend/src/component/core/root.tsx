import { CategoriesProvider, StatsProvider, TagsProvider, UserProvider } from "@/store";
import { ModalProvider } from "@/store/modal";
import React from "react";
import { Toaster } from 'react-hot-toast';

export const Root: React.FC<{ children: React.ReactNode }> = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            {/* <React.StrictMode> */}
            <UserProvider>
                <StatsProvider>
                    <CategoriesProvider>
                        <TagsProvider>
                            <ModalProvider>
                                {children}
                            </ModalProvider>
                        </TagsProvider>
                    </CategoriesProvider>
                </StatsProvider>
            </UserProvider>
            <Toaster />
            {/* </React.StrictMode> */}
        </>
    )
}
