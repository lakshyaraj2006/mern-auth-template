import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Link } from "react-router-dom"

export default function HomePage() {
    return (
        <div className="min-h-screen bg-background">
            {/* HERO */}
            <section className="container mx-auto px-4 py-28 text-center">
                <Badge className="mb-6">Production Ready Auth Infrastructure</Badge>

                <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
                    Secure Authentication Template for Modern Apps
                </h1>

                <p className="text-muted-foreground max-w-2xl mx-auto mb-8 text-lg">
                    A reusable Node.js authentication foundation with JWT lifecycle,
                    verification flows, modular architecture, and production-ready patterns.
                </p>

                <div className="flex gap-4 justify-center">
                    <Link to="https://github.com/lakshyaraj2006/mern-auth-template/archive/refs/heads/master.zip" target="_blank">
                        <Button size="lg">Use Template</Button>
                    </Link>
                    <Link to="https://github.com/lakshyaraj2006/mern-auth-template" target="_blank">
                        <Button size="lg" variant="outline">
                            View GitHub
                        </Button>
                    </Link>
                </div>
            </section>

            {/* FEATURES */}
            <section id="features" className="container mx-auto px-4 py-16">
                <div className="grid md:grid-cols-3 gap-6">

                    <Card>
                        <CardHeader>
                            <CardTitle>JWT Lifecycle</CardTitle>
                        </CardHeader>
                        <CardContent className="text-muted-foreground">
                            Access & refresh tokens with rotation and secure validation patterns.
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Email Verification</CardTitle>
                        </CardHeader>
                        <CardContent className="text-muted-foreground">
                            Verification codes and transactional email flows using modular templates.
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Layered Architecture</CardTitle>
                        </CardHeader>
                        <CardContent className="text-muted-foreground">
                            Controllers, services, middleware, and utilities separated for reuse.
                        </CardContent>
                    </Card>

                </div>
            </section>

            <section id="architecture" className="container mx-auto px-4 py-24 text-center">
                <h2 className="text-3xl font-semibold mb-6">
                    Clean Backend Architecture
                </h2>

                <div className="border rounded-xl p-10 max-w-3xl mx-auto text-muted-foreground">
                    controllers → services → models → middleware → utilities
                </div>
            </section>

            <section id="usage" className="border-t">
                <div className="container mx-auto px-4 py-20 text-center">
                    <h2 className="text-3xl font-semibold mb-4">
                        Start with a Secure Foundation
                    </h2>

                    <p className="text-muted-foreground mb-6">
                        Use this template to bootstrap authentication without rebuilding the core infrastructure.
                    </p>

                    <Button size="lg" onClick={() => {
                        window.navigator.clipboard.writeText('git clone https://github.com/lakshyaraj2006/mern-auth-template.git');
                        window.alert('Clone command copied to clipboard!');
                    }}>Clone Template</Button>
                </div>
            </section>
        </div>
    )
}