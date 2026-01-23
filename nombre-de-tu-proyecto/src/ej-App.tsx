import Heading from "./components/Headings"
import { Section } from "./components/section"
import Counter from "./components/Counter"
import List from "./components/List"



function App() {

    return (
        <>
            <Heading title={"Hello"} />
            <Section title={'Different title'}>This is my Section</Section>
            <Counter />
            <List items={['Coffee', 'Tacos', 'Code']} render={(item: string) => <span className="bold">{item}</span>}></List>
        </>
    )
}

export default App
