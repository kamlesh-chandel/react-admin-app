import { useContext } from "react";
import { AccordionContext } from "./AccordionContext";

function AccordionContent({ id, children }) {
  const { activeItems } = useContext(AccordionContext);

  if (!activeItems.includes(id)) return null;

  return <div>{children}</div>;
}

export default AccordionContent;
