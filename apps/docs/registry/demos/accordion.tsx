import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@zidniryi/ztheme";

export function AccordionDemo() {
  return (
    <Accordion type="single" collapsible className="w-full max-w-md">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>Yes — it's built on Radix UI's Accordion primitive.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Is it styled?</AccordionTrigger>
        <AccordionContent>Yes — with ZTheme's default tokens, fully overridable.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Is it animated?</AccordionTrigger>
        <AccordionContent>Yes — smooth expand/collapse via CSS keyframes.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

export const accordionDemoCode = `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@zidniryi/ztheme";

export function Example() {
  return (
    <Accordion type="single" collapsible className="w-full max-w-md">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>Yes — it's built on Radix UI's Accordion primitive.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`;
