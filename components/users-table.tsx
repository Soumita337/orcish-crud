import { getUsers } from "@/server/users";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Pencil, User} from "lucide-react";
import { Button } from "@/components/ui/button";
import DeleteUserButton from "@/components/delete-user-button";
import { UserForm } from "./forms/user-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default async function UsersTable() {
    const users = await getUsers();
    return(
        <Table>
            <TableCaption>Users List</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Email</TableHead>
                <TableHead>Username</TableHead>
                <TableHead>Created At</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.email}</TableCell>
                      <TableCell>{user.username}</TableCell>
                      <TableCell>{user.createdAt?.toLocaleString()}</TableCell>
<TableCell>
  <Dialog>
    <DialogTrigger asChild>
      <Button variant="ghost">
        <Pencil className="size-4" />
      </Button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        
      </DialogHeader>
    </DialogContent>
  </Dialog>
  
</TableCell>
              </TableRow>
                  ))}
            </TableBody>
          </Table>
    );
}