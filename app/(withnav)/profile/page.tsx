import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  const user = session?.user;

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-4 px-6 pt-32 pb-16">
      <h1 className="font-playfair text-3xl">Profile</h1>
      {user ? (
        <div className="flex flex-col gap-2">
          <p className="text-lg">
            Привет, <span className="font-semibold">{user.name ?? "друг"}</span>!
          </p>
          <p className="text-muted-foreground">
            Email: {user.email ?? "недоступен"}
          </p>
        </div>
      ) : (
        <p className="text-muted-foreground">
          Вы не авторизованы. Войдите, чтобы увидеть профиль.
        </p>
      )}
    </main>
  );
}
