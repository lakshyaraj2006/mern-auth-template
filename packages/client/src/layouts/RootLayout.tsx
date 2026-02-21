import Navbar from "@/components/Navbar";
import { AuthProvider } from "@/context/AuthProvider";
import { Outlet } from "react-router-dom";
import { Toaster } from "sonner";

export default function RootLayout() {
    return (
        <AuthProvider>
            <Navbar />
            <Toaster />
            <Outlet />
        </AuthProvider>
    )
}