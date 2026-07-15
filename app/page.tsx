"use client"

import { Button } from "@/components/ui/button"
import { apiClient } from "@/lib/api-client"

export default function Page() {
  return (
    <div>
      <Button
        onClick={async () => {
          const message = await apiClient.messages.get()
          console.log(message)
        }}
      >
        Click
      </Button>
    </div>
  )
}
