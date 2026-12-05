import { postToNative } from "@/lib/native";

export function speakJapanese(text: string) {
  if (typeof window === "undefined") return;
  // スマホアプリ版は端末の読み上げで話す（Android のアプリ内ではブラウザの読み上げが使えない）
  if (postToNative({ type: "speak", text, lang: "ja-JP", rate: 0.84, pitch: 1.05 })) return;
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 0.82;
  utterance.pitch = 1.05;
  window.speechSynthesis.speak(utterance);
}
