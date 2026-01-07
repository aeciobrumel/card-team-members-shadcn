"use client"

import { Check, ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { useState } from "react"
import type { Role } from "@/types/role"

const item = [
    {
        value: "owner",
        description: "Has full access to all settings",
        label: "Owner",
    },
    {
        value: "billing",
        description: "Can view content",
        label: "Billing",
    },
    {
        value: "editor",
        description: "Can edit content",
        label: "Editor",
    },
    {
        value: "developer",
        description: "Can edit content",
        label: "Developer",
    },

    {
        value: "viewer",
        description: "Can view content",
        label: "Viewer",
    },

]


type Props = {
    value: Role;
    setValue: (newValue: Role) => void;
}
export function Combobox({ value, setValue }: Props) {
    const [open, setOpen] = useState(false)

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className=" justify-between"
                >
                    <span className="truncate text-left">
                        {value
                            ? item.find((item) => item.value === value)?.label
                            : "Select role..."}
                    </span>
                    <ChevronDown className="opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className=" p-0">
                <Command  >
                    <CommandInput placeholder="Select a new Role" className="h-9" />
                    <CommandList>
                        <CommandEmpty>No Role found.</CommandEmpty>
                        <CommandGroup>
                            {item.map((item) => (
                                <CommandItem
                                    key={item.value}
                                    value={item.value}
                                    onSelect={(currentValue) => {
                                        setValue(currentValue as Role)
                                        //             setValue(currentValue === value ? "" : currentValue)
                                        setOpen(false)
                                    }}
                                >
                                    <div>
                                        <p>{item.label}</p>
                                        <p className="text-muted-foreground">{item.description}</p>
                                    </div>

                                    <Check
                                        className={cn(
                                            "ml-auto",
                                            value === item.value ? "opacity-100" : "opacity-0"
                                        )}
                                    />
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    )
}
