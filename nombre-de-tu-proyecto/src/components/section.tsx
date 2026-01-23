import { type ReactNode } from "react";

/* Old way
const Section: React.FC< title: string > = ({ children, title }) => {
    return (
        <section>
            <h2>{title}</h2>
            <p>{children}</p>
        </section>
    )
} */

type SectionProps = {
    title?: string,
    children: ReactNode
}

export const Section = ({children, title = 'My subheding'} : SectionProps) => {
    return (
        <section>
            <h2>{title}</h2>
            <p>{children}</p>
        </section>
    )
}

