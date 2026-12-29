const chat = [
  ["bot", "Hello! 👋 How can I help you today?"],
  ["user", "Tell me about your courses."],
  ["bot", "Sure! We offer 100% Job Guarantee Program, OJT Program and more. Would you like to know details?"],
];

export default function ChatPreview() {
  return (
    <div className="mx-auto w-full max-w-sm overflow-hidden rounded-3xl border-8 border-navy bg-[#efe9e1]">
      <div className="bg-wa px-4 py-3 font-semibold text-white">Your Business</div>
      <div className="space-y-3 p-4 text-sm">
        {chat.map(([from, text]) => (
          <p key={text} className={`w-fit max-w-[85%] rounded-xl px-3 py-2 ${from === "user" ? "ml-auto bg-[#d9fdd3]" : "bg-white"}`}>
            {text}
          </p>
        ))}
      </div>
    </div>
  );
}