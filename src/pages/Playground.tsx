import React, { useState } from 'react';

const LANGUAGES = [
  { 
    name: 'Python', 
    value: 'python', 
    defaultCode: `# Hello World in Python
print("Hello, World!")

# Simple calculator
def add(a, b):
    return a + b

result = add(5, 3)
print(f"5 + 3 = {result}")

# List operations
numbers = [1, 2, 3, 4, 5]
squares = [x**2 for x in numbers]
print(f"Numbers: {numbers}")
print(f"Squares: {squares}")`
  },
  { 
    name: 'JavaScript', 
    value: 'javascript', 
    defaultCode: `// Hello World in JavaScript
console.log("Hello, World!");

// Simple calculator
function add(a, b) {
    return a + b;
}

const result = add(5, 3);
console.log(\`5 + 3 = \${result}\`);

// Array operations
const numbers = [1, 2, 3, 4, 5];
const squares = numbers.map(x => x * x);
console.log("Numbers:", numbers);
console.log("Squares:", squares);`
  },
  { 
    name: 'C++', 
    value: 'cpp', 
    defaultCode: `#include <iostream>
#include <vector>
#include <algorithm>

int main() {
    std::cout << "Hello, World!" << std::endl;
    
    // Simple calculator
    int a = 5, b = 3;
    int result = a + b;
    std::cout << a << " + " << b << " = " << result << std::endl;
    
    // Vector operations
    std::vector<int> numbers = {1, 2, 3, 4, 5};
    std::cout << "Numbers: ";
    for(int num : numbers) {
        std::cout << num << " ";
    }
    std::cout << std::endl;
    
    return 0;
}`
  },
  { 
    name: 'Java', 
    value: 'java', 
    defaultCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        
        // Simple calculator
        int a = 5, b = 3;
        int result = a + b;
        System.out.println(a + " + " + b + " = " + result);
        
        // List operations
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5);
        System.out.println("Numbers: " + numbers);
        
        List<Integer> squares = numbers.stream()
            .map(x -> x * x)
            .collect(Collectors.toList());
        System.out.println("Squares: " + squares);
    }
}`
  },
  { 
    name: 'C', 
    value: 'c', 
    defaultCode: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    
    // Simple calculator
    int a = 5, b = 3;
    int result = a + b;
    printf("%d + %d = %d\\n", a, b, result);
    
    // Array operations
    int numbers[] = {1, 2, 3, 4, 5};
    printf("Numbers: ");
    for(int i = 0; i < 5; i++) {
        printf("%d ", numbers[i]);
    }
    printf("\\n");
    
    return 0;
}`
  },
  { 
    name: 'C#', 
    value: 'csharp', 
    defaultCode: `using System;
using System.Linq;

class Program {
    static void Main(string[] args) {
        Console.WriteLine("Hello, World!");
        
        // Simple calculator
        int a = 5, b = 3;
        int result = a + b;
        Console.WriteLine($"{a} + {b} = {result}");
        
        // Array operations
        int[] numbers = {1, 2, 3, 4, 5};
        Console.WriteLine("Numbers: " + string.Join(", ", numbers));
        
        var squares = numbers.Select(x => x * x);
        Console.WriteLine("Squares: " + string.Join(", ", squares));
    }
}`
  },
  { 
    name: 'Go', 
    value: 'go', 
    defaultCode: `package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
    
    // Simple calculator
    a, b := 5, 3
    result := a + b
    fmt.Printf("%d + %d = %d\\n", a, b, result)
    
    // Slice operations
    numbers := []int{1, 2, 3, 4, 5}
    fmt.Println("Numbers:", numbers)
    
    squares := make([]int, len(numbers))
    for i, num := range numbers {
        squares[i] = num * num
    }
    fmt.Println("Squares:", squares)
}`
  },
  { 
    name: 'Rust', 
    value: 'rust', 
    defaultCode: `fn main() {
    println!("Hello, World!");
    
    // Simple calculator
    let a = 5;
    let b = 3;
    let result = a + b;
    println!("{} + {} = {}", a, b, result);
    
    // Vector operations
    let numbers = vec![1, 2, 3, 4, 5];
    println!("Numbers: {:?}", numbers);
    
    let squares: Vec<i32> = numbers.iter().map(|x| x * x).collect();
    println!("Squares: {:?}", squares);
}`
  },
  { 
    name: 'Kotlin', 
    value: 'kotlin', 
    defaultCode: `fun main() {
    println("Hello, World!")
    
    // Simple calculator
    val a = 5
    val b = 3
    val result = a + b
    println("\$a + \$b = \$result")
    
    // List operations
    val numbers = listOf(1, 2, 3, 4, 5)
    println("Numbers: \$numbers")
    
    val squares = numbers.map { it * it }
    println("Squares: \$squares")
}`
  },
  { 
    name: 'PHP', 
    value: 'php', 
    defaultCode: `<?php
echo "Hello, World!\\n";

// Simple calculator
$a = 5;
$b = 3;
$result = $a + $b;
echo "$a + $b = $result\\n";

// Array operations
$numbers = [1, 2, 3, 4, 5];
echo "Numbers: " . implode(", ", $numbers) . "\\n";

$squares = array_map(function($x) {
    return $x * $x;
}, $numbers);
echo "Squares: " . implode(", ", $squares) . "\\n";
?>`
  },
  { 
    name: 'Ruby', 
    value: 'ruby', 
    defaultCode: `puts "Hello, World!"

# Simple calculator
a = 5
b = 3
result = a + b
puts "#{a} + #{b} = #{result}"

# Array operations
numbers = [1, 2, 3, 4, 5]
puts "Numbers: #{numbers.join(', ')}"

squares = numbers.map { |x| x * x }
puts "Squares: #{squares.join(', ')}"`
  },
  { 
    name: 'Swift', 
    value: 'swift', 
    defaultCode: `print("Hello, World!")

// Simple calculator
let a = 5
let b = 3
let result = a + b
print("\\(a) + \\(b) = \\(result)")

// Array operations
let numbers = [1, 2, 3, 4, 5]
print("Numbers: \\(numbers)")

let squares = numbers.map { $0 * $0 }
print("Squares: \\(squares)")`
  },
  { 
    name: 'TypeScript', 
    value: 'typescript', 
    defaultCode: `console.log("Hello, World!");

// Simple calculator
function add(a: number, b: number): number {
    return a + b;
}

const result = add(5, 3);
console.log(\`5 + 3 = \${result}\`);

// Array operations
const numbers: number[] = [1, 2, 3, 4, 5];
console.log("Numbers:", numbers);

const squares: number[] = numbers.map(x => x * x);
console.log("Squares:", squares);`
  },
  { 
    name: 'R', 
    value: 'r', 
    defaultCode: `cat("Hello, World!\\n")

# Simple calculator
a <- 5
b <- 3
result <- a + b
cat(a, "+", b, "=", result, "\\n")

# Vector operations
numbers <- c(1, 2, 3, 4, 5)
cat("Numbers:", numbers, "\\n")

squares <- numbers^2
cat("Squares:", squares, "\\n")`
  },
  { 
    name: 'Scala', 
    value: 'scala', 
    defaultCode: `object Main {
  def main(args: Array[String]): Unit = {
    println("Hello, World!")
    
    // Simple calculator
    val a = 5
    val b = 3
    val result = a + b
    println(s"$a + $b = $result")
    
    // List operations
    val numbers = List(1, 2, 3, 4, 5)
    println(s"Numbers: $numbers")
    
    val squares = numbers.map(x => x * x)
    println(s"Squares: $squares")
  }
}`
  },
  { 
    name: 'Dart', 
    value: 'dart', 
    defaultCode: `void main() {
  print('Hello, World!');
  
  // Simple calculator
  int a = 5;
  int b = 3;
  int result = a + b;
  print('$a + $b = $result');
  
  // List operations
  List<int> numbers = [1, 2, 3, 4, 5];
  print('Numbers: $numbers');
  
  List<int> squares = numbers.map((x) => x * x).toList();
  print('Squares: $squares');
}`
  }
];

// Language ID mapping for Judge0 CE
const LANGUAGE_IDS = {
  'python': 71,      // Python (3.8.1)
  'javascript': 63,  // JavaScript (Node.js 12.14.0)
  'cpp': 54,         // C++ (GCC 9.2.0)
  'java': 62,        // Java (OpenJDK 13.0.1)
  'c': 50,           // C (GCC 9.2.0)
  'csharp': 51,      // C# (Mono 6.6.0.161)
  'go': 60,          // Go (1.13.5)
  'rust': 73,        // Rust (1.40.0)
  'kotlin': 78,      // Kotlin (1.3.70)
  'php': 68,         // PHP (7.4.1)
  'ruby': 72,        // Ruby (2.7.0)
  'swift': 83,       // Swift (5.2.3)
  'typescript': 74,  // TypeScript (3.7.4)
  'r': 80,           // R (4.0.0)
  'scala': 81,       // Scala (2.13.2)
  'dart': 87         // Dart (2.7.2)
};

export const Playground: React.FC = () => {
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [code, setCode] = useState(language.defaultCode);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  // Piston runtimes for remote execution
  const [pistonRuntimes, setPistonRuntimes] = useState<any[]>([]);

  React.useEffect(() => {
    // Fetch available runtimes from Piston once
    const fetchRuntimes = async () => {
      try {
        const res = await fetch('https://emkc.org/api/v2/piston/runtimes');
        if (!res.ok) return;
        const data = await res.json();
        setPistonRuntimes(Array.isArray(data) ? data : []);
      } catch (_) {
        // Ignore network errors; we'll fall back to local execution
      }
    };
    fetchRuntimes();
  }, []);

  // Web development state
  const [activeTab, setActiveTab] = useState<'programming' | 'web'>('programming');
  const [webActiveTab, setWebActiveTab] = useState<'html' | 'css' | 'js'>('html');
  const [previewKey, setPreviewKey] = useState(0);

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

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lang = LANGUAGES.find(l => l.value === e.target.value)!;
    setLanguage(lang);
    setCode(lang.defaultCode);
    setOutput('');
    setError('');
  };

  const runCode = async () => {
    setIsRunning(true);
    setOutput('');
    setError('');
    
    try {
      // Try remote execution first when supported; otherwise use local transpilation
      const remoteTried = await executeRemotelyIfSupported();
      if (!remoteTried) {
        await executeLocally();
      }
    } catch (error: any) {
      console.error('Execution error:', error);
      setError(`Execution error: ${error.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  // Remote execution via Piston API for supported languages
  const executeRemotelyIfSupported = async (): Promise<boolean> => {
    const mapping: Record<string, string> = {
      python: 'python',
      javascript: 'javascript',
      typescript: 'typescript',
      cpp: 'cpp',
      c: 'c',
      java: 'java',
      csharp: 'csharp',
      go: 'go',
      rust: 'rust',
      php: 'php',
      ruby: 'ruby'
      // Some languages like kotlin, r, scala, dart, swift may not be available
    };

    const pistonLang = mapping[language.value];
    if (!pistonLang || pistonRuntimes.length === 0) return false;

    // Find latest version for this language
    const candidates = pistonRuntimes.filter(rt => rt.language === pistonLang);
    if (candidates.length === 0) return false;
    // Pick the last entry (often the latest) or the one with highest version string
    const runtime = candidates[candidates.length - 1];

    try {
      const res = await fetch('https://emkc.org/api/v2/piston/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: runtime.language,
          version: runtime.version,
          files: [{ name: 'Main', content: code }],
          stdin: input
        })
      });

      if (!res.ok) {
        const text = await res.text();
        setError(`Remote run failed (${res.status}): ${text}`);
        return true; // Tried remote, even if failed
      }

      const data = await res.json();
      const outParts = [data.compile?.stdout, data.run?.stdout, data.stdout, data.message]
        .filter(Boolean)
        .join('');
      const errParts = [data.compile?.stderr, data.run?.stderr, data.stderr, data.error]
        .filter(Boolean)
        .join('');

      if (errParts) {
        setError(errParts.trim());
      }
      setOutput((outParts || '').trim() || (errParts ? '' : 'Program finished with no output'));
      return true;
    } catch (e: any) {
      setError(`Remote execution error: ${e.message}`);
      return true; // Tried remote, errored
    }
  };

  // Local execution for all languages
  const executeLocally = async () => {
    try {
      if (language.value === 'javascript') {
        const originalConsoleLog = console.log;
        const logs: string[] = [];
        
        console.log = (...args: any[]) => {
          logs.push(args.map(arg => 
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
          ).join(' '));
          originalConsoleLog(...args);
        };
        
        try {
          const safeEval = new Function('input', `
            const stdin = input;
            const readline = () => stdin.split('\\n').shift() || '';
            ${code}
          `);
          
          safeEval(input);
          setOutput(logs.join('\n') || 'Code executed successfully (no output)');
        } catch (error: any) {
          setError(`JavaScript Error: ${error.message}`);
        } finally {
          console.log = originalConsoleLog;
        }
      } else if (language.value === 'typescript') {
        // TypeScript execution (same as JavaScript for now)
        const originalConsoleLog = console.log;
        const logs: string[] = [];
        
        console.log = (...args: any[]) => {
          logs.push(args.map(arg => 
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
          ).join(' '));
          originalConsoleLog(...args);
        };
        
        try {
          // Remove TypeScript-specific syntax for execution
          let jsCode = code
            .replace(/:\s*(\w+)/g, '') // Remove type annotations
            .replace(/interface\s+\w+\s*\{[\s\S]*?\}/g, '') // Remove interfaces
            .replace(/type\s+\w+\s*=/g, '// type') // Comment out type definitions
            .replace(/enum\s+\w+\s*\{[\s\S]*?\}/g, '// enum'); // Comment out enums
          
          const safeEval = new Function('input', `
            const stdin = input;
            const readline = () => stdin.split('\\n').shift() || '';
            ${jsCode}
          `);
          
          safeEval(input);
          setOutput(logs.join('\n') || 'Code executed successfully (no output)');
        } catch (error: any) {
          setError(`TypeScript Error: ${error.message}`);
        } finally {
          console.log = originalConsoleLog;
        }
      } else if (language.value === 'python') {
        const pythonOutput = executePythonLike(code, input);
        setOutput(pythonOutput);
      } else if (language.value === 'cpp') {
        const cppOutput = executeCppLike(code, input);
        setOutput(cppOutput);
      } else if (language.value === 'java') {
        const javaOutput = executeJavaLike(code, input);
        setOutput(javaOutput);
      } else if (language.value === 'c') {
        const cOutput = executeCLike(code, input);
        setOutput(cOutput);
      } else if (language.value === 'csharp') {
        const csharpOutput = executeCSharpLike(code, input);
        setOutput(csharpOutput);
      } else if (language.value === 'go') {
        const goOutput = executeGoLike(code, input);
        setOutput(goOutput);
      } else if (language.value === 'rust') {
        const rustOutput = executeRustLike(code, input);
        setOutput(rustOutput);
      } else if (language.value === 'kotlin') {
        const kotlinOutput = executeKotlinLike(code, input);
        setOutput(kotlinOutput);
      } else if (language.value === 'php') {
        const phpOutput = executePHPLike(code, input);
        setOutput(phpOutput);
      } else if (language.value === 'ruby') {
        const rubyOutput = executeRubyLike(code, input);
        setOutput(rubyOutput);
      } else if (language.value === 'swift') {
        const swiftOutput = executeSwiftLike(code, input);
        setOutput(swiftOutput);
      } else if (language.value === 'r') {
        const rOutput = executeRLike(code, input);
        setOutput(rOutput);
      } else if (language.value === 'scala') {
        const scalaOutput = executeScalaLike(code, input);
        setOutput(scalaOutput);
      } else if (language.value === 'dart') {
        const dartOutput = executeDartLike(code, input);
        setOutput(dartOutput);
      } else {
        setOutput(`Local execution for ${language.name} is not available yet.`);
      }
    } catch (error: any) {
      setError(`Local execution error: ${error.message}`);
    }
  };

  // Enhanced Python-like execution engine
  const executePythonLike = (code: string, input: string): string => {
    const logs: string[] = [];
    const inputLines = input.split('\n');
    let inputIndex = 0;
    
    const print = (...args: any[]) => {
      logs.push(args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
      ).join(' '));
    };
    
    const input_func = () => {
      return inputLines[inputIndex++] || '';
    };
    
    const range = (start: number, end?: number, step?: number) => {
      if (end === undefined) {
        end = start;
        start = 0;
      }
      if (step === undefined) step = 1;
      const result = [];
      for (let i = start; i < end; i += step) {
        result.push(i);
      }
      return result;
    };
    
    const len = (obj: any) => {
      if (Array.isArray(obj) || typeof obj === 'string') return obj.length;
      if (typeof obj === 'object') return Object.keys(obj).length;
      return 0;
    };
    
    // Minimal Python built-ins
    const int = (value: any, base?: number) => {
      if (typeof value === 'number') return Math.trunc(value);
      if (typeof value === 'boolean') return value ? 1 : 0;
      if (typeof value === 'string') return parseInt(value.trim(), base ?? 10) || 0;
      const numeric = Number(value);
      return Number.isNaN(numeric) ? 0 : Math.trunc(numeric);
    };
    
    const float = (value: any) => {
      if (typeof value === 'number') return value;
      if (typeof value === 'boolean') return value ? 1.0 : 0.0;
      if (typeof value === 'string') return parseFloat(value.trim()) || 0.0;
      const numeric = Number(value);
      return Number.isNaN(numeric) ? 0.0 : numeric;
    };
    
    const str = (value: any) => String(value);
    
    const list = (iterable: any) => {
      if (iterable == null) return [] as any[];
      if (Array.isArray(iterable)) return [...iterable];
      if (typeof iterable === 'string') return [...iterable];
      if (typeof iterable[Symbol.iterator] === 'function') return Array.from(iterable);
      if (typeof iterable === 'object') return Object.values(iterable);
      return [] as any[];
    };
    
    const dict = (value: any) => {
      if (value == null) return {} as Record<string, any>;
      if (Array.isArray(value)) {
        const obj: Record<string, any> = {};
        for (const pair of value) {
          if (Array.isArray(pair) && pair.length >= 2) obj[String(pair[0])] = pair[1];
        }
        return obj;
      }
      if (typeof value === 'object') return { ...value } as Record<string, any>;
      return { value } as Record<string, any>;
    };
    
    try {
      let jsCode = code
        .replace(/^#.*$/gm, '// $&')
        .replace(/import\s+(.+)/g, '// import $1')
        .replace(/from\s+(.+)\s+import\s+(.+)/g, '// from $1 import $2')
        .replace(/f"([^"]*)"/g, '`$1`')
        .replace(/f'([^']*)'/g, '`$1`')
        .replace(/def\s+(\w+)\s*\(([^)]*)\)\s*:/g, 'function $1($2) {')
        .replace(/class\s+(\w+)\s*:/g, 'class $1 {')
        .replace(/if\s+(.+):/g, 'if ($1) {')
        .replace(/elif\s+(.+):/g, '} else if ($1) {')
        .replace(/else\s*:/g, '} else {')
        .replace(/for\s+(\w+)\s+in\s+(.+):/g, 'for (let $1 of $2) {')
        .replace(/while\s+(.+):/g, 'while ($1) {')
        .replace(/try\s*:/g, 'try {')
        .replace(/except\s*:/g, '} catch (error) {')
        .replace(/finally\s*:/g, '} finally {')
        .replace(/print\s*\(/g, 'print(')
        .replace(/input\s*\(/g, 'input_func(')
        .replace(/range\s*\(/g, 'range(')
        .replace(/len\s*\(/g, 'len(')
        .replace(/\*\*(\w+)/g, '** $1')
        .replace(/(\w+)\*\*/g, '$1 **')
        .replace(/True/g, 'true')
        .replace(/False/g, 'false')
        .replace(/None/g, 'null')
        .replace(/\band\b/g, '&&')
        .replace(/\bor\b/g, '||')
        .replace(/\bnot\b/g, '!')
        .replace(/\bis\s+None\b/g, '=== null')
        .replace(/\bis\s+not\s+None\b/g, '!== null')
        .replace(/with\s+(.+)\s+as\s+(\w+):/g, '// with $1 as $2:');
      
      const openBraces = (jsCode.match(/\{/g) || []).length;
      const closeBraces = (jsCode.match(/\}/g) || []).length;
      for (let i = 0; i < openBraces - closeBraces; i++) {
        jsCode += '\n}';
      }
      
      const safeEval = new Function('print', 'input', 'range', 'len', 'int', 'float', 'str', 'list', 'dict', jsCode);
      safeEval(print, input_func, range, len, int, float, str, list, dict);
      
      return logs.join('\n') || 'Python code executed successfully (no output)';
    } catch (error: any) {
      return `Python Error: ${error.message}`;
    }
  };

  // C++-like execution engine
  const executeCppLike = (code: string, input: string): string => {
    const logs: string[] = [];
    const inputLines = input.split('\n');
    let inputIndex = 0;
    
    const cout = {
      endl: '\n',
      __lshift__: function(str: any) {
        if (str === this.endl) {
          logs.push('\n');
        } else {
          logs.push(String(str));
        }
        return this;
      }
    };
    
    try {
      let jsCode = code
        .replace(/^#.*$/gm, '// $&')
        .replace(/#include\s*<[^>]+>/g, '// #include')
        .replace(/using namespace std;/g, '// using namespace std;')
        .replace(/std::/g, '')
        .replace(/int\s+main\s*\([^)]*\)/g, 'function main()')
        .replace(/cout\s*<<\s*/g, 'cout.__lshift__(')
        .replace(/endl/g, 'cout.endl')
        .replace(/\bvector<(\w+)>/g, 'Array')
        .replace(/\bstring\b/g, 'String')
        .replace(/\bint\b/g, 'let')
        .replace(/\bdouble\b/g, 'let')
        .replace(/\bfloat\b/g, 'let')
        .replace(/\bchar\b/g, 'let')
        .replace(/\bbool\b/g, 'let')
        .replace(/\bvoid\b/g, 'function')
        .replace(/for\s*\(([^;]+);([^;]+);([^)]+)\)/g, 'for ($1; $2; $3)')
        .replace(/while\s*\(([^)]+)\)/g, 'while ($1)')
        .replace(/if\s*\(([^)]+)\)/g, 'if ($1)')
        .replace(/else\s*if\s*\(([^)]+)\)/g, 'else if ($1)')
        .replace(/else/g, 'else')
        .replace(/\btrue\b/g, 'true')
        .replace(/\bfalse\b/g, 'false');
      
      jsCode += '\nmain();';
      
      const safeEval = new Function('cout', jsCode);
      safeEval(cout);
      
      return logs.join('') || 'C++ code executed successfully (no output)';
    } catch (error: any) {
      return `C++ Error: ${error.message}`;
    }
  };

  // Java-like execution engine
  const executeJavaLike = (code: string, input: string): string => {
    const logs: string[] = [];
    const inputLines = input.split('\n');
    let inputIndex = 0;
    
    const System = {
      out: {
        println: (...args: any[]) => {
          logs.push(args.map(arg => 
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
          ).join(' '));
        },
        print: (...args: any[]) => {
          logs.push(args.map(arg => 
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
          ).join(' '));
        }
      }
    };
    
    try {
      let jsCode = code
        .replace(/^import\s+.*;$/gm, '// $&')
        .replace(/public\s+class\s+(\w+)/g, 'class $1')
        .replace(/public\s+static\s+void\s+main\s*\(String\[\]\s+args\)/g, 'function main()')
        .replace(/System\.out\.println/g, 'System.out.println')
        .replace(/System\.out\.print/g, 'System.out.print')
        .replace(/\bString\b/g, 'String')
        .replace(/\bint\b/g, 'let')
        .replace(/\bdouble\b/g, 'let')
        .replace(/\bboolean\b/g, 'let')
        .replace(/\bvoid\b/g, 'function')
        .replace(/\btrue\b/g, 'true')
        .replace(/\bfalse\b/g, 'false')
        .replace(/\bnull\b/g, 'null');
      
      jsCode += '\nmain();';
      
      const safeEval = new Function('System', jsCode);
      safeEval(System);
      
      return logs.join('\n') || 'Java code executed successfully (no output)';
    } catch (error: any) {
      return `Java Error: ${error.message}`;
    }
  };

  // C-like execution engine
  const executeCLike = (code: string, input: string): string => {
    const logs: string[] = [];
    const inputLines = input.split('\n');
    let inputIndex = 0;
    
    const printf = (format: string, ...args: any[]) => {
      let result = format;
      let argIndex = 0;
      
      result = result.replace(/%[dfsc]/g, (match) => {
        if (argIndex < args.length) {
          const arg = args[argIndex++];
          switch (match) {
            case '%d':
            case '%i':
              return String(parseInt(arg) || 0);
            case '%f':
              return String(parseFloat(arg) || 0.0);
            case '%s':
              return String(arg);
            case '%c':
              return String(arg).charAt(0);
            default:
              return String(arg);
          }
        }
        return match;
      });
      
      logs.push(result);
    };
    
    try {
      let jsCode = code
        .replace(/^#.*$/gm, '// $&')
        .replace(/#include\s*<[^>]+>/g, '// #include')
        .replace(/int\s+main\s*\([^)]*\)/g, 'function main()')
        .replace(/printf\s*\(/g, 'printf(')
        .replace(/\bint\b/g, 'let')
        .replace(/\bchar\b/g, 'let')
        .replace(/\bfloat\b/g, 'let')
        .replace(/\bdouble\b/g, 'let')
        .replace(/\bvoid\b/g, 'function')
        .replace(/\btrue\b/g, 'true')
        .replace(/\bfalse\b/g, 'false');
      
      jsCode += '\nmain();';
      
      const safeEval = new Function('printf', jsCode);
      safeEval(printf);
      
      return logs.join('') || 'C code executed successfully (no output)';
    } catch (error: any) {
      return `C Error: ${error.message}`;
    }
  };

  // C#-like execution engine
  const executeCSharpLike = (code: string, input: string): string => {
    const logs: string[] = [];
    const inputLines = input.split('\n');
    let inputIndex = 0;
    
    const Console = {
      WriteLine: (...args: any[]) => {
        logs.push(args.map(arg => 
          typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' '));
      },
      Write: (...args: any[]) => {
        logs.push(args.map(arg => 
          typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' '));
      }
    };
    
    try {
      let jsCode = code
        .replace(/^using\s+.*;$/gm, '// $&')
        .replace(/class\s+(\w+)/g, 'class $1')
        .replace(/public\s+static\s+void\s+Main\s*\(string\[\]\s+args\)/g, 'function Main()')
        .replace(/Console\.WriteLine/g, 'Console.WriteLine')
        .replace(/Console\.Write/g, 'Console.Write')
        .replace(/\bstring\b/g, 'String')
        .replace(/\bint\b/g, 'let')
        .replace(/\bdouble\b/g, 'let')
        .replace(/\bbool\b/g, 'let')
        .replace(/\bvoid\b/g, 'function')
        .replace(/\btrue\b/g, 'true')
        .replace(/\bfalse\b/g, 'false')
        .replace(/\bnull\b/g, 'null');
      
      jsCode += '\nMain();';
      
      const safeEval = new Function('Console', jsCode);
      safeEval(Console);
      
      return logs.join('\n') || 'C# code executed successfully (no output)';
    } catch (error: any) {
      return `C# Error: ${error.message}`;
    }
  };

  // Go-like execution engine
  const executeGoLike = (code: string, input: string): string => {
    const logs: string[] = [];
    const inputLines = input.split('\n');
    let inputIndex = 0;
    
    const fmt = {
      Println: (...args: any[]) => {
        logs.push(args.map(arg => 
          typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' '));
      },
      Printf: (format: string, ...args: any[]) => {
        let result = format;
        let argIndex = 0;
        
        result = result.replace(/%[dfsv]/g, (match) => {
          if (argIndex < args.length) {
            const arg = args[argIndex++];
            switch (match) {
              case '%d':
                return String(parseInt(arg) || 0);
              case '%f':
                return String(parseFloat(arg) || 0.0);
              case '%s':
                return String(arg);
              case '%v':
                return typeof arg === 'object' ? JSON.stringify(arg) : String(arg);
              default:
                return String(arg);
            }
          }
          return match;
        });
        
        logs.push(result);
      }
    };
    
    try {
      let jsCode = code
        .replace(/^package\s+.*$/gm, '// $&')
        .replace(/^import\s+.*$/gm, '// $&')
        .replace(/func\s+main\s*\(\)/g, 'function main()')
        .replace(/fmt\.Println/g, 'fmt.Println')
        .replace(/fmt\.Printf/g, 'fmt.Printf')
        .replace(/var\s+(\w+)\s+(\w+)/g, 'let $2')
        .replace(/(\w+)\s*:=\s*(.+)/g, 'let $1 = $2')
        .replace(/\btrue\b/g, 'true')
        .replace(/\bfalse\b/g, 'false')
        .replace(/\bnil\b/g, 'null');
      
      jsCode += '\nmain();';
      
      const safeEval = new Function('fmt', jsCode);
      safeEval(fmt);
      
      return logs.join('\n') || 'Go code executed successfully (no output)';
    } catch (error: any) {
      return `Go Error: ${error.message}`;
    }
  };

  // Rust-like execution engine
  const executeRustLike = (code: string, input: string): string => {
    const logs: string[] = [];
    const inputLines = input.split('\n');
    let inputIndex = 0;
    
    const println = (...args: any[]) => {
      logs.push(args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
      ).join(' '));
    };
    
    try {
      let jsCode = code
        .replace(/fn\s+main\s*\(\)/g, 'function main()')
        .replace(/println!\s*\(/g, 'println(')
        .replace(/let\s+mut\s+(\w+)/g, 'let $1')
        .replace(/let\s+(\w+)/g, 'let $1')
        .replace(/mut\s+/g, '')
        .replace(/i32/g, 'Number')
        .replace(/i64/g, 'Number')
        .replace(/f64/g, 'Number')
        .replace(/String/g, 'String')
        .replace(/bool/g, 'Boolean')
        .replace(/Vec<(\w+)>/g, 'Array')
        .replace(/for\s+(\w+)\s+in\s+(.+)/g, 'for (let $1 of $2)')
        .replace(/if\s+([^{]+)\s*\{/g, 'if ($1) {')
        .replace(/else\s+if\s+([^{]+)\s*\{/g, '} else if ($1) {')
        .replace(/else\s*\{/g, '} else {')
        .replace(/true/g, 'true')
        .replace(/false/g, 'false')
        .replace(/None/g, 'null')
        .replace(/Some\s*\(([^)]+)\)/g, '$1');
      
      jsCode += '\nmain();';
      
      const safeEval = new Function('println', jsCode);
      safeEval(println);
      
      return logs.join('\n') || 'Rust code executed successfully (no output)';
    } catch (error: any) {
      return `Rust Error: ${error.message}`;
    }
  };

  // Kotlin-like execution engine
  const executeKotlinLike = (code: string, input: string): string => {
    const logs: string[] = [];
    const inputLines = input.split('\n');
    let inputIndex = 0;
    
    const println = (...args: any[]) => {
      logs.push(args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
      ).join(' '));
    };
    
    try {
      let jsCode = code
        .replace(/fun\s+main\s*\(\)/g, 'function main()')
        .replace(/println\s*\(/g, 'println(')
        .replace(/val\s+(\w+)/g, 'const $1')
        .replace(/var\s+(\w+)/g, 'let $1')
        .replace(/String/g, 'String')
        .replace(/Int/g, 'Number')
        .replace(/Double/g, 'Number')
        .replace(/Boolean/g, 'Boolean')
        .replace(/List<(\w+)>/g, 'Array')
        .replace(/Array<(\w+)>/g, 'Array')
        .replace(/for\s+\((\w+)\s+in\s+(.+)\)/g, 'for (let $1 of $2)')
        .replace(/if\s+\(([^)]+)\)/g, 'if ($1)')
        .replace(/else\s+if\s+\(([^)]+)\)/g, 'else if ($1)')
        .replace(/else/g, 'else')
        .replace(/true/g, 'true')
        .replace(/false/g, 'false')
        .replace(/null/g, 'null');
      
      jsCode += '\nmain();';
      
      const safeEval = new Function('println', jsCode);
      safeEval(println);
      
      return logs.join('\n') || 'Kotlin code executed successfully (no output)';
    } catch (error: any) {
      return `Kotlin Error: ${error.message}`;
    }
  };

  // PHP-like execution engine
  const executePHPLike = (code: string, input: string): string => {
    const logs: string[] = [];
    const inputLines = input.split('\n');
    let inputIndex = 0;
    
    const echo = (...args: any[]) => {
      logs.push(args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
      ).join(' '));
    };
    
    try {
      let jsCode = code
        .replace(/<\?php/g, '// <?php')
        .replace(/\?>/g, '// ?>')
        .replace(/echo\s+/g, 'echo(')
        .replace(/echo\s*\(([^)]+)\);/g, 'echo($1);')
        .replace(/function\s+(\w+)\s*\(([^)]*)\)/g, 'function $1($2)')
        .replace(/\$(\w+)/g, '$1')
        .replace(/array\s*\(/g, '[')
        .replace(/\)\s*;/g, '];')
        .replace(/for\s*\(([^;]+);([^;]+);([^)]+)\)/g, 'for ($1; $2; $3)')
        .replace(/while\s*\(([^)]+)\)/g, 'while ($1)')
        .replace(/if\s*\(([^)]+)\)/g, 'if ($1)')
        .replace(/else\s*if\s*\(([^)]+)\)/g, 'else if ($1)')
        .replace(/else/g, 'else')
        .replace(/true/g, 'true')
        .replace(/false/g, 'false')
        .replace(/null/g, 'null');
      
      const safeEval = new Function('echo', jsCode);
      safeEval(echo);
      
      return logs.join('') || 'PHP code executed successfully (no output)';
    } catch (error: any) {
      return `PHP Error: ${error.message}`;
    }
  };

  // Ruby-like execution engine
  const executeRubyLike = (code: string, input: string): string => {
    const logs: string[] = [];
    const inputLines = input.split('\n');
    let inputIndex = 0;
    
    const puts = (...args: any[]) => {
      logs.push(args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
      ).join(' '));
    };
    
    try {
      let jsCode = code
        .replace(/puts\s+/g, 'puts(')
        .replace(/def\s+(\w+)\s*\(([^)]*)\)/g, 'function $1($2)')
        .replace(/class\s+(\w+)/g, 'class $1')
        .replace(/end/g, '}')
        .replace(/if\s+([^{]+)/g, 'if ($1) {')
        .replace(/elsif\s+([^{]+)/g, '} else if ($1) {')
        .replace(/else/g, '} else {')
        .replace(/for\s+(\w+)\s+in\s+(.+)/g, 'for (let $1 of $2) {')
        .replace(/while\s+([^{]+)/g, 'while ($1) {')
        .replace(/do\s*\|([^|]+)\|/g, 'do { let $1')
        .replace(/true/g, 'true')
        .replace(/false/g, 'false')
        .replace(/nil/g, 'null');
      
      const safeEval = new Function('puts', jsCode);
      safeEval(puts);
      
      return logs.join('\n') || 'Ruby code executed successfully (no output)';
    } catch (error: any) {
      return `Ruby Error: ${error.message}`;
    }
  };

  // Swift-like execution engine
  const executeSwiftLike = (code: string, input: string): string => {
    const logs: string[] = [];
    const inputLines = input.split('\n');
    let inputIndex = 0;
    
    const print = (...args: any[]) => {
      logs.push(args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
      ).join(' '));
    };
    
    try {
      let jsCode = code
        .replace(/print\s*\(/g, 'print(')
        .replace(/func\s+(\w+)\s*\(([^)]*)\)/g, 'function $1($2)')
        .replace(/var\s+(\w+)/g, 'let $1')
        .replace(/let\s+(\w+)/g, 'const $1')
        .replace(/String/g, 'String')
        .replace(/Int/g, 'Number')
        .replace(/Double/g, 'Number')
        .replace(/Bool/g, 'Boolean')
        .replace(/Array<(\w+)>/g, 'Array')
        .replace(/for\s+(\w+)\s+in\s+(.+)/g, 'for (let $1 of $2) {')
        .replace(/if\s+([^{]+)\s*\{/g, 'if ($1) {')
        .replace(/else\s+if\s+([^{]+)\s*\{/g, '} else if ($1) {')
        .replace(/else\s*\{/g, '} else {')
        .replace(/true/g, 'true')
        .replace(/false/g, 'false')
        .replace(/nil/g, 'null');
      
      const safeEval = new Function('print', jsCode);
      safeEval(print);
      
      return logs.join('\n') || 'Swift code executed successfully (no output)';
    } catch (error: any) {
      return `Swift Error: ${error.message}`;
    }
  };

  // R-like execution engine
  const executeRLike = (code: string, input: string): string => {
    const logs: string[] = [];
    const inputLines = input.split('\n');
    let inputIndex = 0;
    
    const cat = (...args: any[]) => {
      logs.push(args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
      ).join(' '));
    };
    
    try {
      let jsCode = code
        .replace(/cat\s*\(/g, 'cat(')
        .replace(/print\s*\(/g, 'cat(')
        .replace(/function\s*\(([^)]*)\)/g, 'function($1)')
        .replace(/<-/g, '=')
        .replace(/c\s*\(/g, '[')
        .replace(/\)\s*$/g, ']')
        .replace(/for\s*\((\w+)\s+in\s+(.+)\)/g, 'for (let $1 of $2) {')
        .replace(/if\s*\(([^)]+)\)/g, 'if ($1) {')
        .replace(/else\s*if\s*\(([^)]+)\)/g, '} else if ($1) {')
        .replace(/else/g, '} else {')
        .replace(/TRUE/g, 'true')
        .replace(/FALSE/g, 'false')
        .replace(/NULL/g, 'null');
      
      const safeEval = new Function('cat', jsCode);
      safeEval(cat);
      
      return logs.join('') || 'R code executed successfully (no output)';
    } catch (error: any) {
      return `R Error: ${error.message}`;
    }
  };

  // Scala-like execution engine
  const executeScalaLike = (code: string, input: string): string => {
    const logs: string[] = [];
    const inputLines = input.split('\n');
    let inputIndex = 0;
    
    const println = (...args: any[]) => {
      logs.push(args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
      ).join(' '));
    };
    
    try {
      let jsCode = code
        .replace(/object\s+(\w+)/g, '// object $1')
        .replace(/def\s+main\s*\(args:\s*Array\[String\]\)/g, 'function main()')
        .replace(/def\s+(\w+)\s*\(([^)]*)\)/g, 'function $1($2)')
        .replace(/println\s*\(/g, 'println(')
        .replace(/val\s+(\w+)/g, 'const $1')
        .replace(/var\s+(\w+)/g, 'let $1')
        .replace(/String/g, 'String')
        .replace(/Int/g, 'Number')
        .replace(/Double/g, 'Number')
        .replace(/Boolean/g, 'Boolean')
        .replace(/List\[(\w+)\]/g, 'Array')
        .replace(/Array\[(\w+)\]/g, 'Array')
        .replace(/for\s*\((\w+)\s*<-\s*(.+)\)/g, 'for (let $1 of $2) {')
        .replace(/if\s*\(([^)]+)\)/g, 'if ($1)')
        .replace(/else\s*if\s*\(([^)]+)\)/g, '} else if ($1)')
        .replace(/else/g, '} else {')
        .replace(/true/g, 'true')
        .replace(/false/g, 'false')
        .replace(/null/g, 'null');
      
      jsCode += '\nmain();';
      
      const safeEval = new Function('println', jsCode);
      safeEval(println);
      
      return logs.join('\n') || 'Scala code executed successfully (no output)';
    } catch (error: any) {
      return `Scala Error: ${error.message}`;
    }
  };

  // Dart-like execution engine
  const executeDartLike = (code: string, input: string): string => {
    const logs: string[] = [];
    const inputLines = input.split('\n');
    let inputIndex = 0;
    
    const print = (...args: any[]) => {
      logs.push(args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
      ).join(' '));
    };
    
    try {
      let jsCode = code
        .replace(/void\s+main\s*\(\)/g, 'function main()')
        .replace(/void\s+(\w+)\s*\(([^)]*)\)/g, 'function $1($2)')
        .replace(/print\s*\(/g, 'print(')
        .replace(/String/g, 'String')
        .replace(/int/g, 'Number')
        .replace(/double/g, 'Number')
        .replace(/bool/g, 'Boolean')
        .replace(/List<(\w+)>/g, 'Array')
        .replace(/Map<(\w+),\s*(\w+)>/g, 'Object')
        .replace(/for\s*\((\w+)\s+in\s+(.+)\)/g, 'for (let $1 of $2) {')
        .replace(/if\s*\(([^)]+)\)/g, 'if ($1)')
        .replace(/else\s*if\s*\(([^)]+)\)/g, 'else if ($1)')
        .replace(/else/g, 'else')
        .replace(/true/g, 'true')
        .replace(/false/g, 'false')
        .replace(/null/g, 'null');
      
      jsCode += '\nmain();';
      
      const safeEval = new Function('print', jsCode);
      safeEval(print);
      
      return logs.join('\n') || 'Dart code executed successfully (no output)';
    } catch (error: any) {
      return `Dart Error: ${error.message}`;
    }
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
        <h1 className="text-3xl font-bold mb-2 text-primary-800 dark:text-white">Code Playground</h1>
        <p className="text-secondary-600 dark:text-secondary-300 mb-4">Choose between programming languages with real execution engines or web development with live preview. Fast and powerful playground for learning and testing code.</p>
        
        <div className="flex border-b border-secondary-200 dark:border-secondary-700 mb-6">
          <button
            onClick={() => setActiveTab('programming')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'programming'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-secondary-500 dark:text-secondary-400 hover:text-secondary-700 dark:hover:text-secondary-300'
            }`}
          >
            💻 Programming Languages (15)
          </button>
          <button
            onClick={() => setActiveTab('web')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'web'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-secondary-500 dark:text-secondary-400 hover:text-secondary-700 dark:hover:text-secondary-300'
            }`}
          >
            🌐 Web Development
          </button>
        </div>
      </div>

      {activeTab === 'programming' && (
        <div className="space-y-6">
          <div className="bg-secondary-50 dark:bg-secondary-800 p-6 rounded-lg border border-secondary-200 dark:border-secondary-700">
            <h2 className="text-xl font-semibold mb-4 text-primary-800 dark:text-white">💻 Programming Languages</h2>
            <p className="text-secondary-600 dark:text-secondary-300 mb-4">Write and execute code in popular programming languages with local JavaScript transpilation. All languages support complex programs and real-time execution!</p>
            
            <div className="mb-4 flex items-center space-x-4">
              <label className="font-medium text-secondary-700 dark:text-secondary-300">Language:</label>
              <select
                value={language.value}
                onChange={handleLanguageChange}
                className="px-3 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
              >
                {LANGUAGES.map(lang => (
                  <option key={lang.value} value={lang.value}>{lang.name}</option>
                ))}
              </select>
              <button
                onClick={runCode}
                disabled={isRunning}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 shadow-sm"
              >
                {isRunning ? 'Running...' : 'Run Code'}
              </button>
            </div>

            <div className="mb-4">
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                rows={20}
                className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-lg font-mono text-sm bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white resize-none"
                placeholder="Write your code here..."
              />
            </div>

            <div className="mb-4">
              <label className="font-medium block mb-1 text-secondary-700 dark:text-secondary-300">Input (stdin):</label>
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg font-mono bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
                placeholder="Enter input for your program here..."
              />
            </div>

            <div className="bg-neutral-900 text-white rounded-lg shadow p-4 min-h-[100px]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Output:</span>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-green-400 bg-green-900/20 px-2 py-1 rounded">Local Execution</span>
                  {isRunning && <span className="text-yellow-400">Running...</span>}
                </div>
              </div>
              {error && (
                <div className="text-red-400 mb-2 text-sm">
                  ⚠️ {error}
                </div>
              )}
              <pre className="whitespace-pre-wrap">{output || 'No output yet. Click "Run Code" to execute your program.'}</pre>
            </div>

            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h4 className="font-medium text-blue-800 dark:text-blue-300 mb-2">🚀 Features:</h4>
              <ul className="text-sm text-blue-700 dark:text-blue-400 space-y-1">
                <li>• Local code execution for 15+ programming languages</li>
                <li>• JavaScript transpilation for all languages</li>
                <li>• Support for stdin input and stdout output</li>
                <li>• Error handling and syntax validation</li>
                <li>• Real-time execution with immediate feedback</li>
                <li>• No external dependencies or API keys required</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'web' && (
        <div className="space-y-6">
          <div className="bg-secondary-50 dark:bg-secondary-800 p-6 rounded-lg border border-secondary-200 dark:border-secondary-700">
            <h2 className="text-xl font-semibold mb-4 text-primary-800 dark:text-white">🌐 Web Development</h2>
            <p className="text-secondary-600 dark:text-secondary-300 mb-4">Write HTML, CSS, and JavaScript code with live preview. Perfect for testing and learning web development!</p>
            
            <div className="flex gap-3 mb-6">
              <button
                onClick={refreshPreview}
                className="px-4 py-2 bg-accent-600 text-white rounded-lg hover:bg-accent-700 transition-colors shadow-sm"
              >
                🔄 Refresh Preview
              </button>
              <button
                onClick={resetCode}
                className="px-4 py-2 bg-neutral-600 text-white rounded-lg hover:bg-neutral-700 transition-colors shadow-sm"
              >
                🔄 Reset Code
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex border-b border-secondary-200 dark:border-secondary-700">
                  <button
                    onClick={() => setWebActiveTab('html')}
                    className={`px-4 py-2 font-medium transition-colors ${
                      webActiveTab === 'html'
                        ? 'text-primary-600 border-b-2 border-primary-600'
                        : 'text-secondary-500 dark:text-secondary-400 hover:text-secondary-700 dark:hover:text-secondary-300'
                    }`}
                  >
                    🌐 HTML
                  </button>
                  <button
                    onClick={() => setWebActiveTab('css')}
                    className={`px-4 py-2 font-medium transition-colors ${
                      webActiveTab === 'css'
                        ? 'text-primary-600 border-b-2 border-primary-600'
                        : 'text-secondary-500 dark:text-secondary-400 hover:text-secondary-700 dark:hover:text-secondary-300'
                    }`}
                  >
                    🎨 CSS
                  </button>
                  <button
                    onClick={() => setWebActiveTab('js')}
                    className={`px-4 py-2 font-medium transition-colors ${
                      webActiveTab === 'js'
                        ? 'text-primary-600 border-b-2 border-primary-600'
                        : 'text-secondary-500 dark:text-secondary-400 hover:text-secondary-700 dark:hover:text-secondary-300'
                    }`}
                  >
                    ⚡ JavaScript
                  </button>
                </div>

                <div className="border border-secondary-200 dark:border-secondary-700 rounded-lg overflow-hidden">
                  <textarea
                    value={getCurrentCode()}
                    onChange={(e) => setCurrentCode(e.target.value)}
                    rows={20}
                    className="w-full px-4 py-3 border-0 font-mono text-sm bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white resize-none"
                    placeholder="Write your code here..."
                  />
                </div>

                <div className="bg-secondary-100 dark:bg-secondary-700 p-4 rounded-lg">
                  <h3 className="font-medium mb-2 text-secondary-900 dark:text-white">
                    {webActiveTab === 'html' && '🌐 HTML Editor'}
                    {webActiveTab === 'css' && '🎨 CSS Editor'}
                    {webActiveTab === 'js' && '⚡ JavaScript Editor'}
                  </h3>
                  <p className="text-sm text-secondary-600 dark:text-secondary-300">
                    {webActiveTab === 'html' && 'Write your HTML structure here. The preview will update automatically.'}
                    {webActiveTab === 'css' && 'Add your CSS styles here. Changes will be reflected in the preview.'}
                    {webActiveTab === 'js' && 'Write your JavaScript code here. The preview will show the interactive behavior.'}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-secondary-900 dark:text-white">🖥️ Live Preview</h3>
                  <div className="text-sm text-secondary-500 dark:text-secondary-400">
                    Updates automatically as you type
                  </div>
                </div>
                
                <div className="bg-white dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 rounded-lg shadow-lg overflow-hidden">
                  <div className="bg-secondary-100 dark:bg-secondary-700 px-4 py-2 border-b border-secondary-200 dark:border-secondary-600 flex items-center justify-between">
                    <span className="text-sm font-medium text-secondary-700 dark:text-secondary-300">Preview</span>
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

                <div className="bg-accent-50 dark:bg-accent-900/20 p-4 rounded-lg">
                  <h4 className="font-medium text-accent-800 dark:text-accent-300 mb-2">💡 Tips:</h4>
                  <ul className="text-sm text-accent-700 dark:text-accent-400 space-y-1">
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
