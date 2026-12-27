import { PasswordInput } from "@/components/houdini/password-input"

export default function PasswordInputDemo() {
  return (
    <div className="grid w-full max-w-xl gap-6 sm:grid-cols-2">
      <PasswordInput title="Password" placeholder="Enter password" />
      <PasswordInput title="Password" defaultValue="houdini" error hint="Text hint" />
    </div>
  )
}
