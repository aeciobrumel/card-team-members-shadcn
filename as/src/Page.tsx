import { Button } from "./components/ui/button";

const Page = () => {
    return (

        <div className="min-h-screen min-w-screen flex items-center justify-center">

            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>

        </div>
    );

}

export default Page;