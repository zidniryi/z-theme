import type { MDXComponents } from "mdx/types";
import { CodeBlock } from "./components/code-block";
import { ComponentPreview } from "./components/component-preview";
import { PropsTable } from "./components/props-table";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    pre: (props) => <CodeBlock {...props} />,
    ComponentPreview,
    PropsTable,
    ...components,
  };
}
