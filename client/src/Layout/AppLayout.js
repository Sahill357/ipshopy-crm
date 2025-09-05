import { Outlet, useLocation } from "react-router-dom"
import Header from "./Header"
import Footer from "./Footer"
import { Suspense } from "react"
import ProtectedRoute from "../Routes/ProtectedRoute"


export default function AppLayout() {
    const location = useLocation();
    
    // Define routes where header should not be shown
    const noHeaderRoutes = ['/Login', '/SignUp', '/SetPassword'];
    const shouldShowHeader = !noHeaderRoutes.includes(location.pathname);
    
    return (
        <ProtectedRoute>
            {shouldShowHeader && <Header />}
            <main>
                <Suspense fallback={<div>Loading...</div>}>
                    <Outlet />
                </Suspense>
            </main>
            <Footer />
        </ProtectedRoute>
    )
}