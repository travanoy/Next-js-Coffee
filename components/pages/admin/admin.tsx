import { Suspense } from "react";
import Loading from "@/app/loading";
import AdminSections from "@/components/pages/admin/components/admin-sections";
import CoffeeSection from "@/entities/coffee/ui/coffee-section";
import PostsSection from "@/entities/posts/ui/posts-section";

export const metadata = {
  title: "Coffee Shop | Admin",
  description: "Admin dashboard",
};

export default function AdminPage() {
  return (
    <AdminSections
      coffee={
        <Suspense fallback={<Loading />}>
          <CoffeeSection />
        </Suspense>
      }
      posts={
        <Suspense fallback={<Loading />}>
          <PostsSection />
        </Suspense>
      }
    />
  );
}
