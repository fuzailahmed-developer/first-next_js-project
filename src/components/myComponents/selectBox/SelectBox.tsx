"use client"
import * as React from "react"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"


const SelectBox = () => {

    const [selectVal, setSelectVal] = React.useState("")

    const handleSelectVal = (value: string) => {
        setSelectVal(value)
    }

    return (
        <Select onValueChange={handleSelectVal}>
            <SelectTrigger className={`w-[180px] sm:flex hidden`}>
                <SelectValue placeholder="Select Size" />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectLabel>Pizza Size</SelectLabel>
                    <SelectItem value="small">Small (8")</SelectItem>
                    <SelectItem value="medium">Medium (10")</SelectItem>
                    <SelectItem value="large">Large (12")</SelectItem>
                    <SelectItem value="xlarge">Extra Large (14")</SelectItem>
                </SelectGroup>
            </SelectContent>
        </Select>

    )
}

export default SelectBox