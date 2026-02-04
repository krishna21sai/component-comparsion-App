'use client';

import React from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
    CardAction,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Checkbox } from "@/components/ui/checkbox";

/* -------------------------------- CARD -------------------------------- */

interface ShadcnCardProps {
    data: {
        title: string;
        description: string;
        content: string;
        imageUrl?: string;
        badgeText?: string;
    };
}

export function ShadcnCard({ data }: ShadcnCardProps) {
    const image = data.imageUrl || "/card-image.png";

    return (
        <Card className="relative mx-auto w-full max-w-sm overflow-hidden rounded-2xl">
            {/* Image */}
            <img
                src={image}
                alt="Card cover"
                className="aspect-video w-full object-cover brightness-75"
                onError={(e) => {
                    (e.target as HTMLImageElement).src =
                        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800";
                }}
            />



            <CardHeader className="relative">
                <CardAction>
                    <Badge variant="secondary">
                        {data.badgeText ?? "Featured"}
                    </Badge>
                </CardAction>

                <CardTitle className="text-xl font-bold">
                    {data.title}
                </CardTitle>

                <CardDescription>
                    {data.description}
                </CardDescription>
            </CardHeader>

            <CardContent className="relative text-sm text-muted-foreground">
                {data.content}
            </CardContent>

            <CardFooter>
                <Button className="w-full">View Event</Button>
            </CardFooter>
        </Card>
    );
}

/* -------------------------------- BUTTON -------------------------------- */

export function ShadcnButton() {
    return (
        <div className="flex flex-col gap-3 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950">
            <span className="text-xs font-semibold text-muted-foreground">
                Default Button
            </span>
            <Button>Button</Button>
        </div>
    );
}

/* -------------------------------- INPUT -------------------------------- */

export function ShadcnInput() {
    return (
        <div className="flex flex-col gap-3 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950">
            <Input type="email" placeholder="Email address" />
        </div>
    );
}

/* -------------------------------- AVATAR -------------------------------- */

export function ShadcnAvatar() {
    return (
        <div className="flex gap-4 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950">
            <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>CN</AvatarFallback>
            </Avatar>

            <Avatar>
                <AvatarFallback>KR</AvatarFallback>
            </Avatar>
        </div>
    );
}

/* -------------------------------- SWITCH -------------------------------- */

export function ShadcnSwitch() {
    return (
        <div className="flex items-center gap-4 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950">
            <span className="text-sm">Airplane Mode</span>
            <Switch />
        </div>
    );
}

/* -------------------------------- ALERT -------------------------------- */

export function ShadcnAlert() {
    return (
        <div className="p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950 max-w-md">
            <Alert>
                <AlertTitle>Heads up!</AlertTitle>
                <AlertDescription>
                    You can add components using the ShadCN CLI.
                </AlertDescription>
            </Alert>
        </div>
    );
}

/* -------------------------------- CHECKBOX -------------------------------- */

export function ShadcnCheckbox() {
    return (
        <div className="flex items-center gap-2 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950">
            <Checkbox id="terms" />
            <label
                htmlFor="terms"
                className="text-sm font-medium leading-none"
            >
                Accept terms and conditions
            </label>
        </div>
    );
}
