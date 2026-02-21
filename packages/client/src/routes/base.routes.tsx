import PersistLogin from "@/components/persist-login.component";
import HomePage from "@/pages/base/Home";
import { type RouteObject } from "react-router-dom";

export const baseRoutes: RouteObject[] = [
    {
        element: <PersistLogin />,
        children: [
            { index: true, element: <HomePage /> }
        ]
    }
]