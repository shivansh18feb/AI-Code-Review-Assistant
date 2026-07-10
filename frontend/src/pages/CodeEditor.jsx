import { useState } from "react";
import MonacoCodeEditor from "../components/editor/MonacoCodeEditor";

export default function CodeEditor() {
  const [language, setLanguage] = useState("java");

  const [code, setCode] = useState(`public class Main {
    public static void main(String[] args) {
        System.out.println("Hello");
    }
}`);

  return (
    <div className="container-fluid mt-3">
      <div className="d-flex justify-content-between mb-3">
        <select
          className="form-select w-auto"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="java">Java</option>
          <option value="python">Python</option>
          <option value="javascript">JavaScript</option>
        </select>
      </div>

      <MonacoCodeEditor
        language={language}
        code={code}
        onChange={(value) => setCode(value || "")}
      />
    </div>
  );
}