"use client";

import * as React from "react"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"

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
  return (
    <ScrollArea className="w-full whitespace-nowrap rounded-md">
      <div className="flex w-max space-x-2 p-2">
        {categories.map((category) => (
          <Button
            key={category.name}
            variant="ghost"
            className="h-8 px-3"
          >
            {category.name}
          </Button>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}
