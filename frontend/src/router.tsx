import * as React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import * as page from '@/pages';
import { Sidebar } from '@/component/widget/sidebar';
import { ProtectedRouteAuth } from '@/pages/protected-route';

export const Router = () => (
    <BrowserRouter>
        <Sidebar />

        <Routes>
            <Route element={<page.Main />} path="/" />
            <Route element={<page.Hub />} path="/hub" />
            <Route element={<page.Card />} path="/card/:id" />

            {/* list */}
            <Route element={<page.Community />} path="/community" />
            <Route element={<page.Catalog />} path="/catalog" />
            <Route element={<page.Categories />} path="/categories" />
            <Route element={<page.StatKits />} path="/stats" />
            <Route element={<page.Tags />} path="/tags" />

            {/* redactor */}
            <Route
                element={
                    <ProtectedRouteAuth>
                        <page.RedactorCard />
                    </ProtectedRouteAuth>
                }
                path="/redactor-card/:category"
            />
            <Route
                element={
                    <ProtectedRouteAuth>
                        <page.RedactorStatKit />
                    </ProtectedRouteAuth>
                }
                path="/redactor-statkit/:id?"
            />

            {/* profile */}
            <Route element={<page.Profile />} path="/profile/:id" />
            <Route element={<page.Auth />} path="/auth" />
            <Route element={<page.ChangePassword />} path="/change-psw" />
            <Route element={<page.ResetPassword />} path="/reset-psw" />

            <Route element={<page.NotFound />} path="*" />
        </Routes>
    </BrowserRouter>
);
