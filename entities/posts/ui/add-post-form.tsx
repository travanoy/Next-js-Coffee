"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useDialogStore } from "@/shared/store/dialog.store";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { createPostSchema, type CreatePostSchema } from "../schema/posts.schema";
import postsApi from "../services/posts.services";

export function AddPostForm() {
  const router = useRouter();
  const { isOpen, open, close } = useDialogStore();

  
  const { register, handleSubmit, formState: { errors } } = useForm<CreatePostSchema>({
    resolver: zodResolver(createPostSchema),
    defaultValues: {
      title: "",
      body: "",
    }
  });

  const handleCreatePost = async (data: CreatePostSchema) => {
    try {
      const { title, body } = data;
      const created = await postsApi.createPost({ title, body });
      if (!created) return;
      close();
      router.refresh();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(value) => (value ? open() : close())}>
      <DialogTrigger render={<Button variant="default">Add Post</Button>} />
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit(handleCreatePost)}>
          <DialogHeader>
            <DialogTitle>Add Post</DialogTitle>
            <DialogDescription>Add a new post to the database</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="title">Title</Label>
              <Input {...register("title")} id="title" name="title" required />
            </Field>
            {errors.title && <p className="text-red-500">{errors.title.message}</p>}
            <Field>
              <Label htmlFor="body">Body</Label>
              <Input {...register("body")} id="body" name="body" required />
            </Field>
            {errors.body && <p className="text-red-500">{errors.body.message}</p>}
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" type="button">Cancel</Button>} />
            <Button type="submit" variant="default">Add Post</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
