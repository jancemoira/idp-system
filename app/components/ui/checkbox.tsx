import * as React from "react"

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string
}

export function Checkbox({ id, ...props }: CheckboxProps) {
  return (
    <input
      type="checkbox"
      id={id}
      className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
      {...props}
    />
  )
}