import { ArrowRight } from "lucide-react";
import { Button, Icon } from "../atoms";
export default function Form({ children, onSubmit, error, busy, action }) {
  return (
    <form onSubmit={onSubmit}>
      {children}
      {error && <div role="alert">{error}</div>}
      <Button className="primary" variant="contained" type="submit" disabled={busy}>
        {busy ? "Please wait…" : action}
        <Icon symbol={ArrowRight} />
      </Button>
    </form>
  );
}

