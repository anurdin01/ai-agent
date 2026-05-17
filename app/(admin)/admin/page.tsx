import { redirect } from "next/navigation";

export default function AdminIndexPage() {
  // Automatically redirect the base /admin route to /admin/users
  redirect("/admin/users");
}
