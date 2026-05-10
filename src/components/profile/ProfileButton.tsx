"use client";

import Link from "next/link";
import { ReactNode } from "react";
import toast from "react-hot-toast";

interface ProfileButtonProps {
    label: string;
    icon: ReactNode;
    action: ProfileButtonAction;
    className?: string;
}

interface ProfileButtonAction {
    type: "link" | "copy" | "internal";
    value: string;
}

export function ProfileButton({
    label,
    icon,
    className,
    action,
}: ProfileButtonProps) {
    const baseStyles = `bg-white/3 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-all duration-300 cursor-pointer w-full py-4 text-base font-semibold rounded-xl ${className ?? ""} flex items-center justify-center gap-3 group`;

    if (action.type === "internal") {
        return (
            <Link className={baseStyles} href={action.value}>
                <span>{icon}</span>
                {label}
            </Link>
        );
    }

    return action.type === "link" ? (
        <a className={baseStyles} href={action.value} target="_blank">
            <span>{icon}</span>
            {label}
        </a>
    ) : (
        <div
            className={baseStyles}
            onClick={() => {
                navigator.clipboard.writeText(action.value);
                toast.dismissAll();
                toast.success("Copied to clipboard!");
            }}
        >
            <span>{icon}</span>
            {label}
        </div>
    );
}
