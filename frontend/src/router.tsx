import { BrowserRouter, Route, Routes } from "react-router-dom"
import * as page from '@/pages'
import { Sidebar } from "./component/widget/sidebar/sidebar"
import { ProtectedRouteAuth } from "./pages/protected-route"
import { useTrySetCategory, useTrySetStat, useTrySetTag, useTrySetUser } from "./lib/hook"

export const Router = () => {
    useTrySetUser()
    useTrySetTag()
    useTrySetCategory()
    useTrySetStat()

    return (
        <BrowserRouter>
            {/* <GlobalLoading /> */}
            <Sidebar />

            <Routes>
                <Route element={<page.Main />} path="/" />
                <Route element={<page.Hub />} path="/hub" />
                <Route element={<page.Users />} path="/community" />
                <Route element={<page.Catalog />} path="/catalog" />
                <Route element={<page.Categories />} path="/categories" />
                <Route element={<page.StatKits />} path="/stats" />
                <Route element={<page.Tags />} path="/tags" />

                <Route element={<page.Card />} path="/card/:id" />

                <Route element={<ProtectedRouteAuth><page.RedactorCard /></ProtectedRouteAuth>} path="/redactor-card/:category" />
                <Route element={<ProtectedRouteAuth><page.CreateTag /></ProtectedRouteAuth>} path="/create-tag" />
                <Route element={<ProtectedRouteAuth><page.CreateCategory /></ProtectedRouteAuth>} path="/create-category" />
                <Route element={<ProtectedRouteAuth><page.CreateSubCategory /></ProtectedRouteAuth>} path="/create-subcategory/:id" />
                <Route element={<ProtectedRouteAuth><page.CreateStat /></ProtectedRouteAuth>} path="/create-stat" />
                <Route element={<ProtectedRouteAuth><page.RedactorStatKit /></ProtectedRouteAuth>} path="/redactor-statkit" />

                <Route element={<page.Profile />} path="/profile/:id" />
                <Route element={<page.Auth />} path="/auth" />
                <Route element={<page.ChangePassword />} path="/change-psw" />
                <Route element={<page.ResetPassword />} path="/reset-psw" />

                <Route element={<page._404 />} path="*" />
            </Routes>
        </BrowserRouter>
    )
}
