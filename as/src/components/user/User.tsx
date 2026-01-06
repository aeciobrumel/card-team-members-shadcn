import type { UserI } from "@/types/UserI";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Combobox } from "../ui/Combobox";

const User = (user: UserI) => {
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
            <div className="flex-1 ">
                <div className="">{user.name}</div>
                <div className="text-sm text-muted-foreground">{user.description}</div>
            </div>
            <div>
                <Combobox></Combobox>
            </div>
        </div>

    );
}
export default User;