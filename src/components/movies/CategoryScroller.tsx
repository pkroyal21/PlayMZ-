"use client";

import * as React from "react"
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils";

const categories = [
  { name: "Movie" },
  { name: "Web Series" },
  { name: "Hollywood" },
  { name: "K-Drama" },
  { name: "Bollywood" },
  { name: "Sci-Fi" },
  { name: "Action" },
  { name: "Comedy" },
  { name: "Horror" },
  { name: "Romance" },
]

export default function CategoryScroller() {
  const pathname = usePathname();
  const currentCategory = pathname.startsWith('/category/') ? pathname.split('/')[2] : '';

  return (
    <ScrollArea className="w-full whitespace-nowrap rounded-md">
      <div className="flex w-max space-x-2 p-2">
        {categories.map((category) => {
           const isActive = decodeURIComponent(currentCategory).toLowerCase() === category.name.toLowerCase();
          return (
            <Button
              key={category.name}
              variant={isActive ? "secondary" : "ghost"}
              className={cn("h-8 px-3", {
                  "font-bold": isActive
              })}
              asChild
            >
              <Link href={`/category/${encodeURIComponent(category.name)}`}>
                {category.name}
              </Link>
            </Button>
          )
        })}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}
