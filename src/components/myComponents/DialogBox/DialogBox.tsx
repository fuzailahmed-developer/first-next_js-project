"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"
import Image from "next/image"
import myPizza from "@/assets/pizza-main.png"
import SelectBtn from "./selectBtn/SelectBtn"
import PizzaType from "./pizzaType/PizzaType"

export function OpenDialog() {
  const [selectedTopping, setSelectedTopping] = useState<number | null>(null)

  const buttons = ["Small", "Medium", "Large"]
  const buttons2 = ["Thin", "Thick"]

  const availableType = [
    { type: "Chicken", price: "10", id: 1 },
    { type: "Mushroom", price: "50", id: 2 },
    { type: "Cheese", price: "30", id: 3 },
  ]

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-orange-200 border-primary text-primary rounded-xl border hover:text-white">
          Choose
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[650px] bg-white text-black max-h-[85vh] flex p-0 gap-0 sm:flex-row flex-col sm:overflow-none overflow-auto">
        <VisuallyHidden>
          <DialogTitle>Pizza Customization</DialogTitle>
        </VisuallyHidden>

        <div className="basis-[30%] flex items-center bg-white justify-center px-1 py-2">
          <Image src={myPizza} width={150} height={150} alt="img" />
        </div>

        <div className="basis-[70%] bg-gray-100 py-6 px-4">
          <div className="mb-6">
            <h2 className="font-bold text-lg">Margarita Pizza</h2>
            <p className="text-zinc-600">This is a very healthy pizza.</p>
          </div>

          <SelectBtn heading="Choose the size" buttons={buttons} />
          <div className="mt-3">
            <SelectBtn heading="Choose the crust" buttons={buttons2} />
          </div>

          <div>
            <h3 className="mt-3 mb-2 text-zinc-600">Extra Toppings</h3>
            <div className="flex gap-x-4 *:flex-1 sm:flex-nowrap flex-wrap gap-y-3">
              {availableType.map((item) => (
                <PizzaType
                  key={item.id}
                  price={item.price}
                  type={item.type}
                  selected={selectedTopping === item.id}
                  onSelect={() => setSelectedTopping(item.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
