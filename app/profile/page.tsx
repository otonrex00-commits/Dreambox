import { redirect } from "next/navigation";
import { DreamboxPortal } from "../components/DreamboxPortal";
import { createClient } from "@/lib/supabase/server";

export default async function ProfilePage() {
  const supabase = createClient();

  if (supabase) {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error || !user) redirect("/account");
  }

  return <DreamboxPortal view="profile" />;
}
