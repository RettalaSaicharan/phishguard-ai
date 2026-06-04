import { useState } from "react";
import API from "../services/api";

function Detector() {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState("");

  const analyzeEmail = async () => {
    try {
      const response = await API.post("/classify", {
        email_text: email
      });

      setResult(response.data.prediction);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Phishing Email Detector</h2>

      <textarea
        rows="10"
        cols="50"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />

      <button onClick={analyzeEmail}>
        Analyze
      </button>

      <h3>Result: {result}</h3>
    </div>
  );
}

export default Detector;