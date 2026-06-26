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
    if (!shop || !area || !reward || !distance) {
      alert("全部入力してね");
      return;
    }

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

  const deleteMemo = (index) => {
    const newMemos = memos.filter((_, i) => i !== index);
    setMemos(newMemos);
  };

  useEffect(() => {
    localStorage.setItem("uberMemos", JSON.stringify(memos));
  }, [memos]);

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "480px",
        margin: "0 auto",
        fontFamily: "sans-serif",
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ textAlign: "center" }}>Uberメモ</h1>

      <div
        style={{
          backgroundColor: "white",
          padding: "16px",
          borderRadius: "12px",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="店名を入力"
          value={shop}
          onChange={(e) => setShop(e.target.value)}
          style={inputStyle}
        />

        <input
          type="text"
          placeholder="エリアを入力"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="報酬を入力"
          value={reward}
          onChange={(e) => setReward(e.target.value)}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="距離を入力"
          value={distance}
          onChange={(e) => setDistance(e.target.value)}
          style={inputStyle}
        />

        <button
          onClick={saveMemo}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#111",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          保存
        </button>
      </div>

      {memos.map((memo, index) => (
        <div
          key={index}
          style={{
            backgroundColor: "white",
            padding: "16px",
            borderRadius: "12px",
            marginBottom: "12px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <h2 style={{ margin: "0 0 10px" }}>🍔 {memo.shop}</h2>
          <p>📍 エリア: {memo.area}</p>
          <p>💰 報酬: {memo.reward}円</p>
          <p>🚴 距離: {memo.distance}km</p>
         <p
  style={{
    color:
      Number(memo.unitPrice) >= 250
        ? "green"
        : Number(memo.unitPrice) >= 180
        ? "orange"
        : "red",
    fontWeight: "bold",
  }}
>
  🔥 距離単価: {memo.unitPrice}円/km
</p>

          <button
            onClick={() => deleteMemo(index)}
            style={{
              marginTop: "10px",
              padding: "8px 12px",
              backgroundColor: "#ff4d4f",
              color: "white",
              border: "none",
              borderRadius: "8px",
            }}
          >
            削除
          </button>
        </div>
      ))}
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  boxSizing: "border-box",
  fontSize: "16px",
};

export default App;