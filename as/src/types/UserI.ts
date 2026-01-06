import type { Role } from "./role";

export type UserI = {
    id: string;
    name: string;
    description: string;       
    role: Role;
    avatarUrl: string;

}