export default function AIAnalysis({ analysis, loading }) {
  if (!analysis && !loading) return null;

  return (
    <div className="mt-8 border border-gray-800 rounded-2xl p-6 bg-gray-950">

      <h2 className="text-2xl font-semibold mb-6">
        🧠 AI Coach
      </h2>

      {loading ? (
        <p className="text-gray-400">
          Thinking...
        </p>
      ) : (
      <pre
  className={`whitespace-pre-wrap leading-8 ${
    analysis.includes("RESCUE MODE")
      ? "text-red-400"
      : "text-gray-200"
  }`}
>
  {analysis}
</pre>  
      )}

    </div>
  );
}
