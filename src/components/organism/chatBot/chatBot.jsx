
import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!message.trim() || isLoading) return;

    const userMessage = message.trim();

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userMessage },
    ]);

    setMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "خطا در دریافت پاسخ");
      }

      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: data.reply },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "ارتباط با دستیار برقرار نشد. لطفاً دوباره تلاش کن.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-40 right-0 z-5000">
      {isOpen && (
        <div className="mb-4 flex h-[450px] w-[400px] flex-col overflow-hidden rounded-2xl border border-neutral-stroke bg-background-carts shadow-2xl">
          <div className="flex items-center justify-between bg-primary-default p-4 text-white">
            <div>
              <h3 className="font-semibold">
                دستیار هوشمند Nullbyte
              </h3>
              <p className="text-xs opacity-90">
                همیشه آماده پاسخگویی
              </p>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1 transition hover:bg-primary-hover"
            >
              <X size={22} />
            </button>
          </div>

          <div className="flex flex-1 flex-col gap-3 overflow-y-auto bg-layout-background p-4 text-sm">
            {messages.length === 0 && (
              <div className="text-center text-text">
                سلام! چطور می‌تونم کمکت کنم؟
              </div>
            )}

            {messages.map((item, index) => (
              <div
                key={index}
                className={`max-w-[85%] rounded-xl p-3 ${
                  item.sender === "user"
                    ? "self-start bg-primary-default text-white"
                    : "self-end bg-background-carts text-text shadow-sm"
                }`}
              >
                {item.text}
              </div>
            ))}

            {isLoading && (
              <div className="self-end rounded-xl bg-background-carts p-3 text-text">
                در حال پاسخگویی...
              </div>
            )}
          </div>

          <form
            onSubmit={sendMessage}
            className="flex items-center gap-2 border-t border-neutral-stroke bg-background-carts p-3"
          >
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="پیامت رو بنویس..."
              className="min-w-0 flex-1 rounded-lg border border-neutral-stroke bg-layout-background p-2 text-sm text-text outline-none placeholder:text-text-neutral focus:border-primary-default"
            />

            <button
              type="submit"
              disabled={isLoading || !message.trim()}
              className="rounded-lg bg-primary-default p-2 text-white transition hover:bg-primary-hover disabled:opacity-50"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-default text-white shadow-lg transition hover:bg-primary-hover"
      >
        {isOpen ? <X size={26} /> : <MessageCircle size={26} />}
      </button>
    </div>
  );
}

export default ChatBot;
