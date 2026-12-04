'use client';
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Post } from "../types/posts.types";
import postsApi from "../services/posts.services";
import { EditPostForm } from "./edit-post-form";

export default function PostCard({ post }: { post: Post }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async (id: string) => {
    setDeleting(true);
    const deleted = await postsApi.deletePost(id);
    if (!deleted) {
      setDeleting(false);
      return;
    }
    router.refresh();
  }
  return (
    <article key={post.id} className="flex flex-col gap-3 border-2 border-white p-4">
      <h2 className="font-playfair text-2xl text-white">{post.title}</h2>
      <p className="line-clamp-4 text-sm text-white">{post.body}</p>
      <div className="mt-auto flex gap-2">
        <EditPostForm postId={post.id} />
        <Button variant="outline" type="button" className="flex-1" disabled={deleting} onClick={() => handleDelete(post.id)}>Delete</Button>
      </div>
    </article>
  );
}