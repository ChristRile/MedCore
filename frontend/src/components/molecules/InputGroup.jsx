import { Icon } from "@/components/atoms";

export default function InputGroup({ icon, children }) {
  return (
    <div className="group">
      <Icon symbol={icon} />
      {children}
    </div>
  );
}
