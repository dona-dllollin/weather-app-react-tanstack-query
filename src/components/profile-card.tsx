import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

const ProfileCard = () => {
  return (
    <Card>
      <CardContent className="flex flex-col items-center">
        <Avatar className="size-12">
          <AvatarImage
            src="https://plus.unsplash.com/premium_photo-1671656349218-5218444643d8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="user avatar"
          />
          <AvatarFallback>N</AvatarFallback>
        </Avatar>
        <h1 className="text-lg font-semibold mt-4">Riza Chalid</h1>
        <p className="text-sm text-muted-foreground">backend Engineer</p>
        <div className="flex items-center mt-4 gap-2">
          <Button>follow</Button>
          <Button variant={"outline"}>Profile</Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfileCard;
