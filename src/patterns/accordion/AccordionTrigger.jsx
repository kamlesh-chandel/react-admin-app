import { useContext } from "react";
import { AccordionContext } from "./AccordionContext";

function AccordionTrigger({ id, children }) {
  const { toggleItem } = useContext(AccordionContext);

  return <button onClick={() => toggleItem(id)}>{children}</button>;
}

export default AccordionTrigger;
