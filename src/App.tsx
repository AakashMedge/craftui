import Button from "./components/button";


function App() {

  return (
    <main>
      <h1>Hello  There</h1>
      <div className="space-x-2">
      <Button>Submit</Button>
      <Button variant={"primary"}>Submit</Button>
      <Button variant={"destructive"}>Cancel</Button>
      <Button variant={"warning"}>Warning</Button>

      <Button variant={"primary"} disabled>Warning</Button>
      </div>
    </main>
     );
}

export default App
