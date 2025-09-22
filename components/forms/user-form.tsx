"use client"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { email, z } from "zod"
import {useState} from "react";


const formSchema = z.object({
  username: z.string().min(2).max(50),
  email: z.email(),
})

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { createUser, updateUser } from "@/server/users"
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { User } from "@/db/schema";


interface UserFormProps {
  user?: User;
}

export function UserForm({ user }: UserFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: user?.username || "",
      email: user?.email || "",
    },
  });

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);

    try{
        const userData = {
                ...values,
                password:"password123",
            }
            if(user){
              await updateUser(
                {...userData,
                  id:user.id}
              );
            }
            else{
              await createUser(userData);
            }
            
            form.reset();

            toast.success(`User ${user ? "updated" : "added"} successfully`);
            router.refresh();
            setIsLoading(false);
    }
    catch(error)
    {
        console.error(error);
        toast.error(`Failed to ${user ? "update" : "add"} user`);
        
    }
    finally{
        setIsLoading(false);
    }
    
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="Full Name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="Your email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button disabled={isLoading} type="submit">
            {isLoading ? <Loader2 className="ml-2 h-4 w-4 animate-spin" /> : (
            `${user ? "Update" : "Add"} User`
          )}
        </Button>
      </form>
    </Form>
  );
}
