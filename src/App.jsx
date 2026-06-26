import { useState, useEffect } from "react";

function App() {
  const [shop, setShop] = useState("");
  const [area, setArea] = useState("");
  const [reward, setReward] = useState("");
  const [distance, setDistance] = useState("");
  const [memos, setMemos] = useState(() => {
  const savedMemos = localStorage.getItem("uberMemos");

  if (savedMemos) {
    return JSON.parse(savedMemos);
  }

  return [];
});
const saveMemo = () => {
  const newMemo = {
    shop,
    area,
    reward,
    distance,
    unitPrice: (Number(reward) / Number(distance)).toFixed(0),
  };

  setMemos([...memos, newMemo]);

  setShop("");
  setArea("");
  setReward("");
  setDistance("");

  alert("保存しました");
};
useEffect(() => {
  localStorage.setItem("uberMemos", JSON.stringify(memos));
}, [memos]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Uberメモ</h1>

      <input
        type="text"
        placeholder="店名を入力"
        value={shop}
        onChange={(e) => setShop(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="エリアを入力"
        value={area}
        onChange={(e) => setArea(e.target.value)}
      />

      <input
        type="text"
        placeholder="報酬を入力"
        value={reward}
        onChange={(e) => setReward(e.target.value)}
      />

      <input
        type="text"
        placeholder="距離を入力"
        value={distance}
        onChange={(e) => setDistance(e.target.value)}
      />
      <button onClick={saveMemo}>
  保存
</button>
{memos.map((memo, index) => (
  <div key={index}>
    <p>店名: {memo.shop}</p>
    <p>エリア: {memo.area}</p>
    <p>報酬: {memo.reward}</p>
    <p>距離: {memo.distance}</p>
    <p>距離単価: {memo.unitPrice}円/km</p>
    
    <button
  onClick={() => {
    const newMemos = memos.filter((_, i) => i !== index);
    setMemos(newMemos);
  }}
>
  削除
</button>
  </div>
  
))}
    </div>
  );
}

export default App;