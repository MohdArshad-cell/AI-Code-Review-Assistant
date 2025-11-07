import React, { useEffect, useState } from "react";
import Lottie from "lottie-react";

interface LottieAnimationProps {
  animationUrl: string; // JSON URL from LottieFiles
  width?: number;
  height?: number;
}

const LottieAnimation: React.FC<LottieAnimationProps> = ({
  animationUrl,
  width = 150,
  height = 150,
}) => {
  const [animationData, setAnimationData] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLottie = async () => {
      try {
        const response = await fetch(animationUrl);
        if (!response.ok) throw new Error("Failed to load Lottie JSON");
        const json = await response.json();
        setAnimationData(json);
      } catch (err) {
        console.error("Lottie load error:", err);
        setError("Animation failed to load");
      }
    };
    fetchLottie();
  }, [animationUrl]);

  if (error) {
    return (
      <div
        className="text-gray-400 text-sm text-center"
        style={{ width, height }}
      >
        {error}
      </div>
    );
  }

  if (!animationData) {
    return (
      <div
        className="animate-pulse bg-gray-800 rounded-lg"
        style={{ width, height }}
      />
    );
  }

  return (
    <div
      style={{
        cursor: "default",
        width,
        height,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Lottie
        animationData={animationData}
        loop
        autoplay
        style={{ width, height }}
      />
    </div>
  );
};

export default LottieAnimation;
