"use client";

import { Eye, EyeOff, Lock } from "lucide-react";
import { useState } from "react";
import { cx, focusRing } from "./styles";
import { TextField, type TextFieldProps } from "./text-field";

export function PasswordField(props: Omit<TextFieldProps, "type" | "icon" | "trailing">) {
  const [shown, setShown] = useState(false);
  const Icon = shown ? EyeOff : Eye;

  return (
    <TextField
      {...props}
      type={shown ? "text" : "password"}
      icon={Lock}
      trailing={
        <button
          type="button"
          disabled={props.disabled}
          onClick={() => setShown(!shown)}
          aria-label={shown ? "Hide password" : "Show password"}
          className={cx("cursor-pointer rounded-full disabled:cursor-not-allowed", focusRing)}
        >
          <Icon className="size-5" aria-hidden="true" />
        </button>
      }
    />
  );
}
