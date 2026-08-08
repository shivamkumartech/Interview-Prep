import State from "./State";

function Central({money}) {
  return (
    <div>
      <h1>Central Component</h1>
      <State money = {money} />
    </div>
  );
}

export default Central;
