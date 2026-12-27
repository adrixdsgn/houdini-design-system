import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/houdini/tabs"

export default function TabsDemo() {
  return (
    <Tabs defaultValue="one" className="max-w-[360px]">
      <TabsList aria-label="Fixed tabs">
        <TabsTrigger value="one">Tab Item</TabsTrigger>
        <TabsTrigger value="two">Tab Item</TabsTrigger>
        <TabsTrigger value="three">Tab Item</TabsTrigger>
      </TabsList>
      {["one", "two", "three"].map((value) => (
        <TabsContent key={value} value={value} className="type-body-14-regular p-4 text-hds-text-tertiary">
          Content {value}
        </TabsContent>
      ))}
    </Tabs>
  )
}
