import { Search } from "lucide-react";
import { Input } from "@/components/atoms";
import InputGroup from "./InputGroup";

export default function SearchBar({ label, ...props }) {
  return (
    <InputGroup icon={Search}>
      <Input type="search" aria-label={label} {...props} />
    </InputGroup>
  );
}
