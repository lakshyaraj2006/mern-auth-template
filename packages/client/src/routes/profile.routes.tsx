import PersistLogin from "@/components/persist-login.component";
import ProtectedRoutes from "@/components/protected-routes.component";
import ProfilePage from "@/pages/profile/index.page";
import { type RouteObject } from "react-router-dom";

export const profileRoutes: RouteObject[] = [
    {
        element: <PersistLogin />,
        children: [
            {
                element: <ProtectedRoutes />,
                children: [
                    { index: true, element: <ProfilePage /> }
                ]
            }
        ]
    }
]
