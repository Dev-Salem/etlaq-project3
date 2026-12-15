import { useState } from "react"
import { CalendarIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

type DatePickerProps = {
  value?: Date
  onChange: (date: Date | undefined) => void
  label?: string
  disabled?: boolean
  locale?: string
}

/** Controlled client-side date input. Persistence belongs to the consuming app. */
export function DatePicker({
  value, onChange, label = "اختر تاريخًا", disabled = false,
  locale = "ar-SA-u-nu-latn-ca-gregory",
}: DatePickerProps) {
  const [open, setOpen] = useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" disabled={disabled} aria-label={label}>
          <CalendarIcon aria-hidden="true" />
          {value ? new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(value) : label}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar mode="single" selected={value} defaultMonth={value}
          onSelect={(date) => { onChange(date); setOpen(false) }} />
      </PopoverContent>
    </Popover>
  )
}
