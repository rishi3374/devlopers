/// <reference types="vite/client" />
import React, { useState } from 'react';
// @ts-ignore
import MonacoEditor from 'react-monaco-editor';
import axios from 'axios';

const JUDGE0_LANGUAGES = [
  { id: 71, name: 'Python (3.8.1)', value: 'python', defaultCode: 'print("Hello, Python!")' },
  { id: 54, name: 'C++ (GCC 9.2.0)', value: 'cpp', defaultCode: '#include <iostream>\nint main() { std::cout << "Hello, C++!"; return 0; }' },
  { id: 62, name: 'Java (OpenJDK 13.0.1)', value: 'java', defaultCode: 'public class Main { public static void main(String[] args) { System.out.println("Hello, Java!"); } }' },
  { id: 50, name: 'C (GCC 9.2.0)', value: 'c', defaultCode: '#include <stdio.h>\nint main() { printf("Hello, C!\n"); return 0; }' },
];

const JUDGE0_API = 'https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=true';
const JUDGE0_HEADERS = {
  'Content-Type': 'application/json',
  'X-RapidAPI-Key': import.meta.env.VITE_JUDGE0_API_KEY,
  'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com',
};

export const Playground: React.FC = () => {
  // Programming languages state
  const [language, setLanguage] = useState(JUDGE0_LANGUAGES[0]);
  const [code, setCode] = useState(language.defaultCode);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [input, setInput] = useState('');

  // Web development state
  const [htmlCode, setHtmlCode] = useState(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Playground</title>
</head>
<body>
    <div class="container">
        <h1>Welcome to the Playground!</h1>
        <p>This is a live HTML/CSS/JavaScript playground.</p>
        <button id="demoBtn" class="btn">Click Me!</button>
        <div id="output" class="output"></div>
    </div>
</body>
</html>`);

  const [cssCode, setCssCode] = useState(`/* CSS Styles */
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    margin: 0;
    padding: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    color: white;
}

.container {
    max-width: 800px;
    margin: 0 auto;
    text-align: center;
}

h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

p {
    font-size: 1.2rem;
    margin-bottom: 2rem;
    opacity: 0.9;
}

.btn {
    background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
    border: none;
    color: white;
    padding: 12px 24px;
    font-size: 1.1rem;
    border-radius: 25px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
}

.btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0,0,0,0.3);
}

.output {
    margin-top: 2rem;
    padding: 1rem;
    background: rgba(255,255,255,0.1);
    border-radius: 10px;
    min-height: 100px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
}`);

  const [jsCode, setJsCode] = useState(`// JavaScript Code
document.addEventListener('DOMContentLoaded', function() {
    const btn = document.getElementById('demoBtn');
    const output = document.getElementById('output');
    
    btn.addEventListener('click', function() {
        btn.textContent = 'Clicked!';
        output.innerHTML = '<strong>Button was clicked!</strong><br>Current time: ' + new Date().toLocaleTimeString();
        
        setTimeout(() => {
            btn.textContent = 'Click Me!';
        }, 2000);
    });
    
    console.log('Playground JavaScript loaded successfully!');
});`);

  // Tab state
  const [activeTab, setActiveTab] = useState<'programming' | 'web'>('programming');
  const [webActiveTab, setWebActiveTab] = useState<'html' | 'css' | 'js'>('html');
  const [previewKey, setPreviewKey] = useState(0);

  // Combine all code for preview
  const combinedCode = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Playground Preview</title>
    <style>
        ${cssCode}
    </style>
</head>
<body>
    ${htmlCode.replace(/<head>[\s\S]*?<\/head>/g, '')}
    <script>
        ${jsCode}
    </script>
</body>
</html>`;

  // Programming language handlers
  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lang = JUDGE0_LANGUAGES.find(l => l.value === e.target.value)!;
    setLanguage(lang);
    setCode(lang.defaultCode);
    setOutput('');
  };

  const runCode = async () => {
    setIsRunning(true);
    setOutput('');
    try {
      const res = await axios.post(
        JUDGE0_API,
        {
          source_code: code,
          language_id: language.id,
          stdin: input,
        },
        { headers: JUDGE0_HEADERS }
      );
      setOutput(res.data.stdout || res.data.stderr || res.data.compile_output || 'No output');
    } catch (err: any) {
      setOutput('Error running code. Make sure you have set your VITE_JUDGE0_API_KEY in .env file');
    }
    setIsRunning(false);
  };

  // Web development handlers
  const refreshPreview = () => {
    setPreviewKey(prev => prev + 1);
  };

  const getCurrentCode = () => {
    switch (webActiveTab) {
      case 'html': return htmlCode;
      case 'css': return cssCode;
      case 'js': return jsCode;
      default: return htmlCode;
    }
  };

  const setCurrentCode = (code: string) => {
    switch (webActiveTab) {
      case 'html': setHtmlCode(code); break;
      case 'css': setCssCode(code); break;
      case 'js': setJsCode(code); break;
    }
  };

  const getEditorLanguage = () => {
    switch (webActiveTab) {
      case 'html': return 'html';
      case 'css': return 'css';
      case 'js': return 'javascript';
      default: return 'html';
    }
  };

  const resetCode = () => {
    setHtmlCode(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Playground</title>
</head>
<body>
    <div class="container">
        <h1>Welcome to the Playground!</h1>
        <p>This is a live HTML/CSS/JavaScript playground.</p>
        <button id="demoBtn" class="btn">Click Me!</button>
        <div id="output" class="output"></div>
    </div>
</body>
</html>`);
    setCssCode(`/* CSS Styles */
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    margin: 0;
    padding: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    color: white;
}

.container {
    max-width: 800px;
    margin: 0 auto;
    text-align: center;
}

h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

p {
    font-size: 1.2rem;
    margin-bottom: 2rem;
    opacity: 0.9;
}

.btn {
    background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
    border: none;
    color: white;
    padding: 12px 24px;
    font-size: 1.1rem;
    border-radius: 25px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
}

.btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0,0,0,0.3);
}

.output {
    margin-top: 2rem;
    padding: 1rem;
    background: rgba(255,255,255,0.1);
    border-radius: 10px;
    min-height: 100px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
}`);
    setJsCode(`// JavaScript Code
document.addEventListener('DOMContentLoaded', function() {
    const btn = document.getElementById('demoBtn');
    const output = document.getElementById('output');
    
    btn.addEventListener('click', function() {
        btn.textContent = 'Clicked!';
        output.innerHTML = '<strong>Button was clicked!</strong><br>Current time: ' + new Date().toLocaleTimeString();
        
        setTimeout(() => {
            btn.textContent = 'Click Me!';
        }, 2000);
    });
    
    console.log('Playground JavaScript loaded successfully!');
});`);
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Code Playground</h1>
        <p className="text-gray-600 mb-4">Choose between programming languages or web development with individual HTML, CSS, and JavaScript editors.</p>
        
        <div className="flex border-b border-gray-200 mb-6">
          <button
            onClick={() => setActiveTab('programming')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'programming'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            💻 Programming Languages
          </button>
          <button
            onClick={() => setActiveTab('web')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'web'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            🌐 Web Development
          </button>
        </div>
      </div>

      {activeTab === 'programming' && (
        <div className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">💻 Programming Languages</h2>
            <p className="text-gray-600 mb-4">Write and execute Python, C++, Java, and C code with Judge0 API.</p>
            
            <div className="mb-4 flex items-center space-x-4">
              <label className="font-medium">Language:</label>
              <select
                value={language.value}
                onChange={handleLanguageChange}
                className="px-3 py-2 border border-gray-300 rounded-lg"
              >
                {JUDGE0_LANGUAGES.map(lang => (
                  <option key={lang.value} value={lang.value}>{lang.name}</option>
                ))}
              </select>
              <button
                onClick={runCode}
                disabled={isRunning}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isRunning ? 'Running...' : 'Run Code'}
              </button>
            </div>

            <div className="mb-4">
              <MonacoEditor
                height="300"
                language={language.value === 'cpp' ? 'cpp' : language.value === 'c' ? 'c' : language.value === 'java' ? 'java' : 'python'}
                value={code}
                onChange={setCode as any}
                options={{ fontSize: 16, minimap: { enabled: false } }}
              />
            </div>

            <div className="mb-4">
              <label className="font-medium block mb-1">Input (stdin):</label>
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono"
                placeholder="Enter input for your program here..."
              />
            </div>

            <div className="bg-gray-900 text-white rounded-lg shadow p-4 min-h-[100px]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Output:</span>
                {isRunning && <span className="text-yellow-400">Running...</span>}
              </div>
              <pre className="whitespace-pre-wrap">{output || 'No output yet. Click "Run Code" to execute your program.'}</pre>
            </div>


          </div>
        </div>
      )}

      {activeTab === 'web' && (
        <div className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">🌐 Web Development</h2>
            <p className="text-gray-600 mb-4">Write HTML, CSS, and JavaScript code with live preview. Perfect for testing and learning web development!</p>
            
            <div className="flex gap-3 mb-6">
              <button
                onClick={refreshPreview}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                🔄 Refresh Preview
              </button>
              <button
                onClick={resetCode}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                🔄 Reset Code
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex border-b border-gray-200">
                  <button
                    onClick={() => setWebActiveTab('html')}
                    className={`px-4 py-2 font-medium transition-colors ${
                      webActiveTab === 'html'
                        ? 'text-blue-600 border-b-2 border-blue-600'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    🌐 HTML
                  </button>
                  <button
                    onClick={() => setWebActiveTab('css')}
                    className={`px-4 py-2 font-medium transition-colors ${
                      webActiveTab === 'css'
                        ? 'text-blue-600 border-b-2 border-blue-600'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    🎨 CSS
                  </button>
                  <button
                    onClick={() => setWebActiveTab('js')}
                    className={`px-4 py-2 font-medium transition-colors ${
                      webActiveTab === 'js'
                        ? 'text-blue-600 border-b-2 border-blue-600'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    ⚡ JavaScript
                  </button>
                </div>

                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <MonacoEditor
                    height="400"
                    language={getEditorLanguage()}
                    value={getCurrentCode()}
                    onChange={setCurrentCode as any}
                    options={{
                      fontSize: 14,
                      minimap: { enabled: false },
                      scrollBeyondLastLine: false,
                      automaticLayout: true,
                      theme: 'vs-dark',
                      wordWrap: 'on',
                      lineNumbers: 'on',
                      folding: true,
                      selectOnLineNumbers: true,
                      roundedSelection: false,
                      readOnly: false,
                      cursorStyle: 'line',
                    }}
                  />
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-medium mb-2">
                    {webActiveTab === 'html' && '🌐 HTML Editor'}
                    {webActiveTab === 'css' && '🎨 CSS Editor'}
                    {webActiveTab === 'js' && '⚡ JavaScript Editor'}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {webActiveTab === 'html' && 'Write your HTML structure here. The preview will update automatically.'}
                    {webActiveTab === 'css' && 'Add your CSS styles here. Changes will be reflected in the preview.'}
                    {webActiveTab === 'js' && 'Write your JavaScript code here. The preview will show the interactive behavior.'}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">🖥️ Live Preview</h3>
                  <div className="text-sm text-gray-500">
                    Updates automatically as you type
                  </div>
                </div>
                
                <div className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
                  <div className="bg-gray-100 px-4 py-2 border-b border-gray-200 flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Preview</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                  </div>
                  <iframe
                    key={previewKey}
                    title="Code Playground Preview"
                    srcDoc={combinedCode}
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
                    className="w-full h-[400px] border-0"
                  />
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-800 mb-2">💡 Tips:</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• The preview updates automatically as you type</li>
                    <li>• Use the Refresh button if the preview doesn't update</li>
                    <li>• Check the browser console for JavaScript logs</li>
                    <li>• All three languages work together seamlessly</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}; 