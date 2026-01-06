import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import type { UserI } from "@/types/UserI";
import User from "../user/User";

export const Team = ({ users = [] }: { users: UserI[] }) => {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Team Members
                    <CardDescription>A list of all team members</CardDescription>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {users.map((user) => (
                    <User key={user.id} {...user} />
                ))}
            </CardContent>
        </Card>
    );
}