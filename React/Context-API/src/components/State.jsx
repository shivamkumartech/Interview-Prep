import District from "./District";

function State({money}) {
  return (
    <div>
      <h1>State Component</h1>
      <District money = {money} />
    </div>
  );
}

export default State;
