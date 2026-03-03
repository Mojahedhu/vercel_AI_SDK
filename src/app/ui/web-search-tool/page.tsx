"use client";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import React, { useState } from "react";
import { ChatMessage } from "../../api/web-search-tool/route";

const WebSearchPage = () => {
  const [input, setInput] = useState("");

  const { messages, sendMessage, error, status, stop } = useChat<ChatMessage>({
    transport: new DefaultChatTransport({
      api: "/api/web-search-tool",
    }),
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendMessage({ text: input });
    setInput("");
  };
  console.log(messages);
  return (
    <div className="flex flex-col w-full max-w-md py-24 mx-auto stretch">
      {error && <div className="text-red-500 mb-4">{error.message}</div>}
      {messages.map((message) => {
        const sources = message.parts.filter((part) => {
          return part.type === "source-url";
        });

        return (
          <div key={message.id} className="mb-4">
            <div className="font-semibold">
              {message.role === "user" ? "You:" : "AI:"}
            </div>
            {message.parts.map((part, index) => {
              switch (part.type) {
                case "text":
                  return (
                    <div
                      key={`${message.id}-${index}`}
                      className="whitespace-pre-wrap"
                    >
                      {part.text}
                    </div>
                  );
                case "step-start":
                  switch (true) {
                    case true:
                      return (
                        <div key={`${message.id}-google_search-${index}`}>
                          <div className="bg-zinc-800/50 border border-zinc-700 p-2 rounded mt-1 mb-2">
                            <div className="text-sm text-zinc-500">
                              🔍 Preparing to search...
                            </div>
                          </div>
                          <div className="bg-zinc-800/50 border border-zinc-700 p-2 rounded mt-1 mb-2">
                            🔍 Searching the web...
                          </div>

                          <div className="bg-zinc-800/50 border border-zinc-700 p-2 rounded mt-1 mb-2">
                            <div className="text-sm text-zinc-400">
                              ✅ Web search complete
                            </div>
                          </div>
                        </div>
                      );

                    // case "output-error":
                    //   return (
                    //     <div
                    //       key={`${message.id}-getWeather-${index}`}
                    //       className="bg-zinc-800/50 border border-zinc-700 p-2 rounded mt-1 mb-2"
                    //     >
                    //       <div className="text-sm text-red-400">
                    //         ❌ Web search failed:
                    //       </div>
                    //     </div>
                    //   );
                    default:
                      return null;
                  }
                case "source-url":
                  return (
                    <React.Fragment
                      key={`${message.id}-google_search-${index}`}
                    >
                      {message.role === "assistant" && sources.length > 0 && (
                        <div className="mb-2">
                          <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-blue-600 dark:text-blue-400 text-sm font-medium">
                                Sources ({message.parts.indexOf(part) - 1})
                              </span>
                            </div>

                            <div className="space-y-2">
                              {part.type === "source-url" && (
                                <a
                                  key={`${message.id}-${index}`}
                                  href={part.url}
                                  target={"_blank"}
                                  rel="noopener noreferrer"
                                  className="block text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm underline truncate"
                                  title={part.url}
                                >
                                  {part.title || part.url}
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </React.Fragment>
                  );
                default:
                  return null;
              }
            })}
          </div>
        );
      })}
      {(status === "submitted" || status === "streaming") && (
        <div className="mb-4">
          <div className="flex items-center gap-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-400"></div>
          </div>
        </div>
      )}
      <form
        onSubmit={handleSubmit}
        className="fixed bottom-0 w-full max-w-md mx-auto right-0 left-0 p-4 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 shadow-lg"
      >
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.currentTarget.value)}
            className="flex-1 dark:bg-zinc-800 p-2 border border-zinc-300 dark:border-zinc-700 rounded shadow-xl"
            placeholder="How can I help you"
          />
          {status === "submitted" || status === "streaming" ? (
            <button
              className=" bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded transition-colors"
              onClick={stop}
            >
              Stop
            </button>
          ) : (
            <button
              type="submit"
              disabled={status !== "ready"}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Send
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default WebSearchPage;
