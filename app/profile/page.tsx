import { redirect } from "next/navigation";
import { DreamboxPortal } from "../components/DreamboxPortal";
import { createClient } from "@/lib/supabase/server";

export default async function ProfilePage() {
  const supabase = createClient();
  let accountEmail: string | null = null;

  if (supabase) {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error || !user) redirect("/account");
    accountEmail = user.email ?? null;
  }

  return <DreamboxPortal view="profile" accountEmail={accountEmail} />;
}
