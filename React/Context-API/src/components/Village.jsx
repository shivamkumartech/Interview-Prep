import People from "./People";

function Village({money}) {
  return (
    <div>
      <h1>Village Component</h1>
      <People money = {money}/>
    </div>
  );
}

export default Village;
