import { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement>;

export default function Input({
  className = "",
  ...props
}: Props) {
  return (
    <input
      className={`
        w-full
        rounded-xl
        bg-slate-900
        border
        border-slate-700
        px-4
        py-3
        text-white
        focus:outline-none
        focus:border-amber-500
        ${className}
      `}
      {...props}
    />
  );
}