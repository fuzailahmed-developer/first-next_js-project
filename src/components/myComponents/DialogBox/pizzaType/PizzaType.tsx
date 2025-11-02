import Image from 'next/image'
import pizza from "@/assets/pizza-main.png"
import { Check } from 'lucide-react'

type PizzaTypesProps = {
  type: string
  price: string
  selected: boolean
  onSelect: () => void
}

const PizzaType = ({ type, price, selected, onSelect }: PizzaTypesProps) => {
  return (
    <div
      onClick={onSelect}
      className={`w-[100px] h-[170px] flex flex-col gap-y-1 items-center p-5 rounded-lg relative cursor-pointer transition-all border 
        ${selected ? 'border-orange-400 bg-orange-50' : 'border-transparent bg-white hover:border-orange-200'}`}
    >
      <Image
        src={pizza}
        width={80}
        height={80}
        alt="image"
      />
      <span className="text-zinc-600 text-sm">{type}</span>
      <span className="font-bold">${price}</span>
      {selected && (
        <span className="w-5 h-5 rounded-full flex justify-center items-center absolute top-2 right-2 border border-primary bg-white">
          <Check className="w-2 h-2 text-primary font-extrabold" />
        </span>
      )}
    </div>
  )
}

export default PizzaType
