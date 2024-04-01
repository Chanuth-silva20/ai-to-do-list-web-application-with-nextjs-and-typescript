"use client";

import { Button } from "@/components/ui/button";
import Tasks from "@/components/ui/todovex/tasks";
import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";

export default function Home() {
  const tasks = useQuery(api.tasks.get);
  return (
    <main className="flex flex-col items-center justify-between p-24">
      <h1>Todovex</h1>
      <Button>Hi</Button>
      <Tasks/>
    </main>
  );
}
 