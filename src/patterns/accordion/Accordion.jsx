import { useState } from "react";
import { AccordionContext } from "./AccordionContext";

function Accordion({
  children,
  multiple = false,
  value,
  onChange,
}) {
  const [internalValue, setInternalValue] = useState(["1"]);

  const activeItems = value !== undefined ? value : internalValue;

  const toggleItem = (id) => {
    let next;

    if (multiple) {
      next = activeItems.includes(id)
        ? activeItems.filter((i) => i !== id)
        : [...activeItems, id];
    } else {
      next = activeItems.includes(id) ? [] : [id];
    }

    if (!value !== undefined) {
      setInternalValue(next);
    }

    onChange && onChange(next);
  };

  return (
    <AccordionContext.Provider value={{ activeItems, toggleItem }}>
      {children}
    </AccordionContext.Provider>
  );
}

export default Accordion;
