"use client"

import type React from "react"

import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useRouter } from "next/navigation"

interface SearchBarProps {
  placeholder?: string
  onSearch?: (query: string) => void
  className?: string
}

export function SearchBar({ placeholder = "내 키워드를 분석해보세요", onSearch, className }: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (searchQuery.trim()) {
      if (onSearch) {
        onSearch(searchQuery)
      } else {
        router.push(`/analysis/${encodeURIComponent(searchQuery.trim())}`)
      }
    }
  }

  return (
    <form onSubmit={handleSearch} className={`relative max-w-2xl mx-auto ${className || ""}`}>
      <Input
        type="text"
        placeholder={placeholder}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="h-14 pl-6 pr-14 text-base rounded-full border-2 border-[#295DFA] focus:border-[#295DFA] focus:ring-[#295DFA] transition-colors"
      />
      <Button type="submit" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#295DFA] hover:bg-[#1e47d1] text-white transition-colors">
        <Search className="h-5 w-5" />
      </Button>
    </form>
  )
}
