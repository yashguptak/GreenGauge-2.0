import { useState } from "react";

import axios from "axios";

const API =
  "http://127.0.0.1:8000/api";

const AIChatWidget = () => {

  const [message,
    setMessage] =
      useState("");

  const [chat,
    setChat] =
      useState([]);

  const [loading,
    setLoading] =
      useState(false);

  // =====================================

  const sendMessage =
    async () => {

      if (!message) return;

      const userMessage = {

        role: "user",

        text: message
      };

      setChat((prev) => [

        ...prev,

        userMessage
      ]);

      setLoading(true);

      try {

        const response =
          await axios.post(

            `${API}/chat`,

            {
              message
            }
          );

        console.log(response);

        console.log(response.data);

        setChat((prev) => [

          ...prev,

          {

            role: "ai",

            text:

              response.data.reply ||

              response.data.response ||

              response.data.message ||

              "No response from AI"
          }
        ]);

      } catch (error) {

        console.error(error);

        console.log(
          error.response
        );

        console.log(
          error.response?.data
        );

        setChat((prev) => [

          ...prev,

          {

            role: "ai",

            text:
              "AI service unavailable"
          }
        ]);

      } finally {

        setLoading(false);

        setMessage("");
      }
    };

  return (

    <section
      id="ai-chat"
      className="py-20"
    >

      <div className="container mx-auto px-6">

        <div className="glass-card p-8 max-w-3xl mx-auto">

          <h2 className="text-3xl font-bold text-white mb-6">

            AI Sustainability Assistant

          </h2>

          {/* CHAT */}

          <div className="h-[400px] overflow-y-auto space-y-4 mb-6">

            {chat.map((msg, index) => (

              <div
                key={index}
                className={`p-4 rounded-2xl max-w-[80%] ${
                  msg.role === "user"

                    ? "bg-emerald-500 text-black ml-auto"

                    : "bg-white/10 text-white"
                }`}
              >

                {msg.text}

              </div>
            ))}

            {loading && (

              <div className="bg-white/10 text-white p-4 rounded-2xl w-fit">

                AI is typing...

              </div>
            )}

          </div>

          {/* INPUT */}

          <div className="flex gap-4">

            <input
              type="text"
              placeholder="Ask sustainability questions..."
              value={message}
              onChange={(e) =>
                setMessage(e.target.value)
              }
              className="flex-1 p-4 rounded-2xl bg-white/10 border border-white/10 text-white outline-none"
            />

            <button
              onClick={sendMessage}
              className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-6 rounded-2xl transition-all"
            >

              Send

            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default AIChatWidget;