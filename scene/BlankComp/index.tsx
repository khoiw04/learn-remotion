import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const sentences = [
  { text: "Xin chào mọi người", from: 0, to: 90 },
  { text: "Hôm nay học Remotion", from: 90, to: 180 },
];

const words = [
  { word: "Xin", from: 0, to: 20 },
  { word: "chào", from: 20, to: 45 },
  { word: "mọi", from: 45, to: 65 },
  { word: "người", from: 65, to: 90 },
  { word: "Hôm", from: 90, to: 110 },
  { word: "nay", from: 110, to: 130 },
  { word: "học", from: 130, to: 150 },
  { word: "Remotion", from: 150, to: 180 },
];

const MyComp = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const currentSentence = sentences.find(
    (s) => frame >= s.from && frame < s.to,
  );
  const currentWords = words.filter(
    (w) =>
      currentSentence &&
      w.from >= currentSentence.from &&
      w.to <= currentSentence.to,
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 80,
      }}
    >
      <div
        style={{
          position: "absolute",
          bottom: 160,
          color: "rgba(255,255,255,0.4)",
          fontSize: 36,
          fontWeight: "bold",
        }}
      >
        {currentSentence?.text}
      </div>

      <div
        style={{ position: "absolute", bottom: 80, display: "flex", gap: 10 }}
      >
        {currentWords.map((w, i) => {
          const isActive = frame >= w.from && frame < w.to;
          const pop = spring({
            frame: frame - w.from,
            fps,
            from: 0.5,
            to: 1,
            config: {
              damping: 6,
              stiffness: 250,
            },
          });
          return (
            <span
              key={i}
              style={{
                color: isActive ? "#FFFC00" : "white",
                fontSize: 52,
                fontWeight: "bold",
                textShadow: isActive ? "0 0 20px #FFFC00" : "2px 2px 8px black",
                transform: `scale(${isActive ? pop : 1})`,
                display: "inline-block",
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export default MyComp;
