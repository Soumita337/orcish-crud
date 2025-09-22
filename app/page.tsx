import UsersTable from "@/components/users-table"
import { Button } from "@/components/ui/button"
import {UserPlus} from "lucide-react"



import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { UserForm } from "@/components/forms/user-form";

export default async function Home() {
  return ( 
    <div className="flex flex-col gap-4 max-auto p-8 md:p-24">
      <h1 className="text-2xl font-bold">
        Users
      </h1>
      <div className="flex justify-end">
        <Dialog>
  <DialogTrigger asChild>
    <Button>
        Add User <UserPlus className="size-4"/>
        </Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Add User</DialogTitle>
      <DialogDescription>
        Add Users to the DataBase
      </DialogDescription>
      <UserForm />
    </DialogHeader>
  </DialogContent>
</Dialog>
        
      </div>
      <UsersTable />
    </div>
    
  );
}
