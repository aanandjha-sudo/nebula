import { PageHeader, PageHeaderDescription, PageHeaderHeading } from '@/components/page-header';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
  import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
  import { Button } from '@/components/ui/button';
  import { Input } from '@/components/ui/input';
  import { Label } from '@/components/ui/label';

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader>
        <PageHeaderHeading>My Profile</PageHeaderHeading>
        <PageHeaderDescription>
          Update your personal information and manage your account.
        </PageHeaderDescription>
      </PageHeader>
      <Card>
        <CardHeader>
            <CardTitle>Profile Information</CardTitle>
            <CardDescription>View and edit your public profile details.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                    <AvatarImage src="https://placehold.co/80x80" alt="@user" />
                    <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <Button>Change Photo</Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" defaultValue="Current User" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="user@example.com" disabled />
                </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
