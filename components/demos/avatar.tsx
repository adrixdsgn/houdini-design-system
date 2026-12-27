import { Avatar } from "@/components/houdini/avatar"

export default function AvatarDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {(["main", "banking", "crypto", "premium"] as const).map((variant) => (
        <Avatar key={variant} variant={variant} />
      ))}
      <Avatar variant="initial" initial="Ajaib" />
    </div>
  )
}
