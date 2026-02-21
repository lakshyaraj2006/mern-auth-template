import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { Settings, LogOut, ChevronDown } from "lucide-react"

import { useAuth } from "@/hooks/useAuth"
import useLogout from "@/hooks/useLogout"
import { Link } from "react-router-dom"

export default function Navbar() {
    const { usrInfo: user } = useAuth()
    const logout = useLogout()

    const [open, setOpen] = useState(false)

    const handleLogout = async () => {
        await logout()
    }

    return (
        <header className="border-b bg-background">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">

                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-primary" />
                    <span className="font-semibold">Auth Template</span>
                </div>

                {/* Right Side */}
                {!user ? (
                    <div className="flex items-center gap-3">
                        <Button variant="ghost" asChild>
                            <a href="/auth/signin">Sign In</a>
                        </Button>

                        <Button asChild>
                            <a href="/auth/signup">Sign Up</a>
                        </Button>
                    </div>
                ) : (
                    <DropdownMenu open={open} onOpenChange={setOpen}>
                        <DropdownMenuTrigger asChild>
                            <div className="flex items-center gap-3 cursor-pointer rounded-lg px-2 py-1 hover:bg-muted transition-colors">
                                <span className="text-sm text-muted-foreground">
                                    Welcome {user?.username}
                                </span>

                                <div className="flex items-center gap-2">
                                    <Avatar className="h-9 w-9">
                                        <AvatarImage src={user?.avatar || "/user.png"} />
                                        <AvatarFallback>
                                            {user?.username?.charAt(0)?.toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>

                                    <ChevronDown
                                        className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""
                                            }`}
                                    />
                                </div>
                            </div>

                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end" className="w-48">

                            <DropdownMenuItem asChild>
                                <Link to="/profile/" className="flex items-center gap-2">
                                    <Settings className="h-4 w-4" />
                                    Profile
                                </Link>
                            </DropdownMenuItem>

                            <DropdownMenuItem
                                onClick={handleLogout}
                                className="flex items-center gap-2 cursor-pointer"
                            >
                                <LogOut className="h-4 w-4" />
                                Logout
                            </DropdownMenuItem>

                        </DropdownMenuContent>

                    </DropdownMenu>
                )}
            </div>
        </header >
    )
}