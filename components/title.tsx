import type { ReactNode } from "react";

/** The page's own title, once a page. */
export const PageTitle = ({ children }: { children: ReactNode }) => <h1>{children}</h1>;

/** A part of the page. */
export const Title = ({ children }: { children: ReactNode }) => <h2>{children}</h2>;

/** Inside a part of the page. */
export const SmallTitle = ({ children }: { children: ReactNode }) => <h3>{children}</h3>;
