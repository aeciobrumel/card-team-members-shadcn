import type { UserI } from "@/types/UserI";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Combobox } from "../ui/Combobox";
import { useState } from "react";

const User = (user: UserI) => {

    const [role, setRole] = useState(user.role)
    return (


        <div className="flex items-center justify-between gap-3">
            <Avatar>
                <AvatarImage
                    src={`${user.avatarUrl ?? 'https://github.com/evilrabbit.png'}`}
                    alt="@evilrabbit" >
                </AvatarImage>
                <AvatarFallback>
                </AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-x-hidden">
                <div className="truncate">{user.name}</div>
                <div className="text-sm text-muted-foreground truncate">{user.description}</div>
            </div>
            <div>
                <Combobox value={role} setValue={setRole} />
            </div>
        </div>

    );
}
export default User;