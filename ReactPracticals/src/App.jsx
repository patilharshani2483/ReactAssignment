import ClassComponent from "./Components/ClassComponent";
import { CounterApp } from "./Components/CounterApp";
import { FunctionalComponent } from "./Components/FunctionalComponent";
import { Heading } from "./Components/Heading";
import { Paragraph } from "./Components/Paragraph";
import { Prcatical1 } from "./Components/Practical1";
import { UserCard } from "./Components/UserCard";

const App = () => {
  return (
    <>
      <Prcatical1 />
      <Heading />
      <Paragraph />
      <FunctionalComponent />
      <ClassComponent />
      <CounterApp />

      <UserCard name="Harshani" age={21} location="Surat" />
    </>
  );
};

export default App;