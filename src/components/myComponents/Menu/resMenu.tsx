import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Handbag, Menu, Phone } from "lucide-react"
import Link from "next/link"
import SelectBox from "../selectBox/SelectBox"

export default function ResMenu() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className={"md:hidden border-none shadow-none"}><Menu /></Button>
      </SheetTrigger>
      <SheetContent className="bg-zinc-800 text-white w-[300px]">

        <SheetHeader className="mt-6">
          <SheetTitle className="text-white">Select Size</SheetTitle>
          <SheetDescription className="text-white">Welcome to Pizza Shop</SheetDescription>
        </SheetHeader>


        <div>
          <ul className='flex flex-col items-center font-medium *:text-sm gap-y-6 *:hover:text-primary *:transition-all *:duration-300 justify-center h-[60vh]'>
            <Link href={"#"}><li>Menu</li></Link>
            <Link href={"#"}><li>Orders</li></Link>
            <Link href={"#"} className='relative'>
              <li><Handbag className='w-4' /></li>
              <span className='absolute text-[10px] w-4 h-4 bg-primary text-white rounded-full flex justify-center items-center -right-2 -top-2 z-10'>3</span>
            </Link>
            <Link href={"#"}>
              <li className='flex items-center gap-x-1'><Phone className='w-4' />+92300000000</li>
            </Link>
            <li>
              <SelectBox />
            </li>
          </ul>
        </div>


        <SheetFooter>
          <Button type="submit">Login</Button>
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
