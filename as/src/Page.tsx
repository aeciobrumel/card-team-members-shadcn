import { ModeToggle } from "./components/dark/mode-toggle";
import { Team } from "./components/Team/Team";
import { users } from "./mocks/users";

const Page = () => {
    return (
        <div className="min-h-screen min-w-screen">
            <div className=" flex justify-center p-4">
                <ModeToggle></ModeToggle>
            </div>
            <div className=" flex items-center justify-center">
                <Team users={users}></Team>
            </div>
        </div>
    );

}

export default Page; 4