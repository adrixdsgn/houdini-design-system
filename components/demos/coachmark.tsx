import { Button } from "@/components/houdini/button"
import { Coachmark } from "@/components/houdini/coachmark"

export default function CoachmarkDemo() {
  return (
    <div className="flex w-full flex-wrap justify-center gap-8 py-2">
      <Coachmark title="Title" indicator="1/3" action={<Button variant="outline" size="32">Next</Button>}>
        Make the description as clear as possible.
      </Coachmark>
      <Coachmark title="Title" indicator="2/3" pointer="top">
        Make the description as clear as possible.
      </Coachmark>
    </div>
  )
}
