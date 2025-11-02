
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

export  function TabsBtn() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Tabs defaultValue="pizza">
        <TabsList>
          <TabsTrigger value="pizza">Pizza</TabsTrigger>
          <TabsTrigger value="beverages">Beverages</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  )
}
