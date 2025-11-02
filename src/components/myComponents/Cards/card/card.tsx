import { Button } from "@/components/ui/button"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"
import pizzaImg from "@/assets/pizza-main.png"
import { OpenDialog } from "../../DialogBox/DialogBox"
export type Product = {
    id: string,
    name: string,
    description: string,
    price: number
}


export function ProductCard({ name, description, price }: Product) {
    return (
        <Card className="border-none w-full xl:max-w-[330px] max-w-[300px] mt-5 h-[300px]">
            <CardHeader className="flex justify-center">
                <Image
                    src={pizzaImg}
                    width={130}
                    height={130}
                    alt="image"
                />
            </CardHeader>
            <CardContent>
                <h3 className="font-semibold text-lg">{name}</h3>
                <p className="text-sm">{description}</p>
            </CardContent>
            <CardFooter className="flex justify-between">
                <span>Price <span className="font-semibold">${price}</span></span>
                <OpenDialog />
            </CardFooter>
        </Card>
    )
}
