import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h2: (props) => <h2 className="mt-12 font-display text-2xl font-bold" {...props} />,
  p: (props) => <p className="mt-5 text-lg leading-8 text-soft" {...props} />,
  ul: (props) => <ul className="mt-5 list-disc space-y-2 pl-6 text-lg text-soft" {...props} />,
  pre: (props) => <pre className="post-code" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
