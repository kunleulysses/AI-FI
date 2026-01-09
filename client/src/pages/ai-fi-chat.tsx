import React, { useState, useRef } from "react";
import { Mic, MicOff, Volume2 } from "lucide-react";

type Message = { role: "user" | "ai"; text: string; audio?: string };

export default function AiFiChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const send = async () => {
    const text = input.trim();
    if (!text) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", text }]);
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/ai-fi/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text })
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `HTTP ${res.status}`);
      }
      const body = await res.json();
      setMessages((m) => [...m, { role: "ai", text: body.response || "(no response)" }]);
    } catch (err: any) {
      setError(err.message || "Request failed");
      setMessages((m) => [...m, { role: "ai", text: "❌ " + (err.message || "Request failed") }]);
    } finally {
      setLoading(false);
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' }); // or audio/mp3 if supported, but webm is standard
        await sendAudio(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      setError("Could not access microphone.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const sendAudio = async (audioBlob: Blob) => {
    setLoading(true);
    setError(null);

    // Create FormData
    const formData = new FormData();
    formData.append('audio', audioBlob, 'recording.webm');

    try {
      const res = await fetch("/api/consciousness/voice", {
        method: "POST",
        body: formData
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `HTTP ${res.status}`);
      }

      const body = await res.json();

      // Add user message (transcription)
      // Note: The backend returns the response to the *transcription*. 
      // Ideally it should also return what it heard.
      // Let's assume the backend returns the response directly.
      // We might want to display what the user said if possible, but for now we just show the AI response.
      // Actually, let's append a placeholder for user audio or just the AI response.
      // Wait, the backend logic I wrote returns `response` (text) and `audio` (base64).
      // It doesn't return the transcription of what user said in the final JSON, only logs it.
      // I should probably update backend to return `transcription` too.
      // For now, let's just show AI response.

      setMessages((m) => [...m, { role: "user", text: "🎤 (Voice Message)" }]);
      setMessages((m) => [...m, { role: "ai", text: body.response, audio: body.audio }]);

      // Auto-play audio
      if (body.audio) {
        const audio = new Audio(body.audio);
        audio.play().catch(e => console.error("Auto-play failed:", e));
      }

    } catch (err: any) {
      setError(err.message || "Voice request failed");
      setMessages((m) => [...m, { role: "ai", text: "❌ " + (err.message || "Voice request failed") }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div>
          <div className="text-xs uppercase tracking-wide text-slate-400">AI-Fi Terminal</div>
          <div className="text-lg font-semibold text-slate-100">Interactive Chat</div>
        </div>
        {loading ? (
          <span className="text-emerald-400 text-sm animate-pulse">Processing…</span>
        ) : (
          <span className="text-slate-500 text-sm">Ready</span>
        )}
      </header>

      <main className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
        {messages.length === 0 && (
          <div className="text-slate-500 text-sm">
            Type a command or question, or use the microphone for voice chat.
          </div>
        )}
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`rounded-lg px-4 py-3 whitespace-pre-wrap ${m.role === "user" ? "bg-slate-800 text-slate-100" : "bg-slate-900 text-emerald-200 border border-slate-800"
              }`}
          >
            <div className="text-xs uppercase tracking-wide text-slate-500 mb-1 flex justify-between">
              <span>{m.role === "user" ? "You" : "AI-Fi"}</span>
              {m.audio && (
                <button
                  onClick={() => new Audio(m.audio).play()}
                  className="text-emerald-400 hover:text-emerald-300"
                  title="Replay Audio"
                >
                  <Volume2 size={16} />
                </button>
              )}
            </div>
            <div className="text-sm leading-relaxed">{m.text}</div>
          </div>
        ))}
      </main>

      <footer className="border-t border-slate-800 px-6 py-4">
        <div className="space-y-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            rows={3}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="Ask AI-Fi or issue a command… (Enter to send, Shift+Enter for newline)"
            disabled={loading || isRecording}
          />
          <div className="flex items-center justify-between text-xs text-slate-500">
            {error ? <span className="text-rose-400">{error}</span> : <span>Calls the backend chat bridge directly.</span>}
            <div className="flex gap-2">
              <button
                onClick={isRecording ? stopRecording : startRecording}
                disabled={loading}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition ${isRecording
                    ? "bg-rose-500 hover:bg-rose-600 text-white animate-pulse"
                    : "bg-slate-700 hover:bg-slate-600 text-slate-200"
                  }`}
              >
                {isRecording ? <MicOff size={16} /> : <Mic size={16} />}
                {isRecording ? "Stop" : "Voice"}
              </button>
              <button
                onClick={send}
                disabled={loading || !input.trim()}
                className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-slate-950 px-4 py-2 rounded-md text-sm font-semibold transition"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
