import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button, Icon, Input, Label } from "@/components/atoms";
import InputGroup from "./InputGroup";

export default function Field({ name, label, icon, type = "text", ...props }) {
  const [visible, toggle] = useState(false);
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <InputGroup icon={icon}>
        <Input
          id={name}
          name={name}
          type={visible ? "text" : type}
          required
          {...props}
        />
        {type === "password" && (
          <Button
            variant="text"
            aria-label={visible ? "Hide password" : "Show password"}
            onClick={() => toggle(!visible)}
          >
            <Icon symbol={visible ? EyeOff : Eye} />
          </Button>
        )}
      </InputGroup>
    </div>
  );
}
