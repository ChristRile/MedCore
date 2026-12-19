import { Heading } from "@/components/atoms";
export default function Workspace({ title }) {
  return (
    <>
      <Heading>
        {title === "Roles & permissions" ? "Roles & access control" : title}
      </Heading>
      {title !== "Overview" && <p>This section is not available yet.</p>}
    </>
  );
}
