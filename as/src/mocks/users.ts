import type { UserI } from "@/types/UserI";

export const users: UserI[] = [
    {
        id: "u1",
        name: "John Doe",
        description: "Software Engineer",
        role: "developer",
        avatarUrl: "https://github.com/evilrabbit.png",
    },
    {
        id: "u2",
        name: "Sara Smith",
        description: "Product Manager",
        role: "billing",
        avatarUrl: "https://github.com/shadcn.png",
    },
    {
        id: "u3",
        name: "Alex Johnson",
        description: "UX Designer",
        role: "viewer",
        avatarUrl: "https://github.com/leerob.png",
    },
];
