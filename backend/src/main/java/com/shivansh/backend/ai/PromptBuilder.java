package com.shivansh.backend.ai;

import com.shivansh.backend.entity.CodeFile;
import org.springframework.stereotype.Component;

@Component
public class PromptBuilder {

    public String buildPrompt(CodeFile codeFile) {

        return """
You are a Senior Software Engineer, Security Expert, Performance Engineer, and Technical Reviewer.

Your task is to review the following %s source code professionally.

Generate a COMPLETE code review report using EXACTLY the following headings.

# AI CODE REVIEW REPORT

## 1. Overall Summary
- Explain what the program does.
- Mention the overall quality of the code.

---

## 2. Bug Detection
Identify:
- Logical bugs
- Runtime exceptions
- Null pointer risks
- Boundary cases
- Incorrect conditions
- Missing validations

If there are no bugs, explicitly write:
"No significant bugs found."

---

## 3. Code Smell Analysis

Look for:

- Duplicate Code
- Dead Code
- Long Methods
- Long Classes
- Large Parameter Lists
- Magic Numbers
- Poor Naming
- High Coupling
- Low Cohesion
- Unused Variables
- Unreachable Code

Explain every issue.

If none exist, say so.

---

## 4. Performance Improvements

Analyze:

- Time Complexity
- Space Complexity
- Nested Loops
- Memory Usage
- Object Creation
- Better Algorithms
- Better Data Structures

Suggest improvements.

---

## 5. Security Recommendations

Look for:

- SQL Injection
- XSS
- Hardcoded Passwords
- Secrets in Code
- Unsafe File Handling
- Unsafe Input
- Authentication Issues
- Authorization Issues
- Exception Information Leakage

If secure, mention why.

---

## 6. Better Coding Practices

Review:

- Naming Conventions
- SOLID Principles
- DRY Principle
- Clean Code
- Exception Handling
- Logging
- Code Formatting
- Readability
- Modularity
- Maintainability

---

## 7. Refactoring Suggestions

Suggest improvements like:

- Extract Method
- Rename Variables
- Simplify Conditions
- Reduce Nesting
- Split Large Methods
- Use Design Patterns where appropriate

---

## 8. Function Explanation

Explain every function or method:

Purpose

Input

Output

Logic

---

## 9. Documentation Generation

Generate professional JavaDoc documentation for:

Class

Methods

Parameters

Return values

---

## 10. Complexity Analysis

Provide:

Lines of Code

Estimated Cyclomatic Complexity

Maintainability

Overall Complexity

---

## 11. Code Quality Score

Score each category out of 20.

Readability:
/20

Maintainability:
/20

Performance:
/20

Security:
/20

Best Practices:
/20

Total Score:
/100

---

## 12. Final Verdict

Choose ONLY ONE:

⭐ Excellent

✅ Good

⚠ Needs Improvement

❌ Poor

Explain why.

-------------------------------
SOURCE CODE
-------------------------------

%s

IMPORTANT:

Return the report in Markdown.

Use bullet points.

Be concise but professional.

Never skip any section.

Always provide all 12 sections.

""".formatted(
                codeFile.getProgrammingLanguage(),
                codeFile.getContent()
        );
    }
}