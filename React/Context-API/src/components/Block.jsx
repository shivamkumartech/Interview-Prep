import Village from "./Village";

function Block({money}) {
  return (
    <div>
      <h1>Block Component</h1>
      <Village money = {money}/>
    </div>
  );
}

export default Block;
