import { useState } from "react";
import Accordion from "../patterns/accordion";

const itemList = [
  { id: "1", question: "Question 1", answer: "Answer 1" },
  { id: "2", question: "Question 2", answer: "Answer 2" },
  { id: "3", question: "Question 3", answer: "Answer 3" },
  { id: "4", question: "Question 4", answer: "Answer 4" },
];

function AccordionDemo() {
  const [value, setValue] = useState(["1"]);

  return (
    <>
      <Accordion 
      value={value}
      onChange={setValue}
      multiple
      >
        {itemList.map(({ id, question, answer }) => (
          <Accordion.Item key={id}>
            <Accordion.Trigger id={id}>{question}</Accordion.Trigger>
            <Accordion.Content id={id}>{answer}</Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion>
    </>
  );
}

export default AccordionDemo;
