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
    public String buildRefactorPrompt(CodeFile codeFile) {

        return """
            You are a Senior Java Software Architect.
            
            Refactor the following %s code.
            
            Objectives:
            
            - Improve readability
            - Improve maintainability
            - Follow SOLID principles
            - Follow Clean Code principles
            - Remove duplicate code
            - Improve variable names
            - Improve method names
            - Reduce nesting
            - Improve formatting
            - Improve performance where possible
            - Do NOT change the program behaviour.
            
            Return ONLY the following sections.
            
            # REFACTORED CODE
            
            <Complete refactored source code>
            
            ---
            
            # CHANGES MADE
            
            - List every improvement.
            
            ---
            
            # BEST PRACTICES APPLIED
            
            - List the clean code principles applied.
            
            Do not include any extra explanation outside these sections.
            
            SOURCE CODE:
            
            %s
            """.formatted(
                            codeFile.getProgrammingLanguage(),
                            codeFile.getContent()
        );
    }

    public String buildQualityScorePrompt(CodeFile codeFile) {

        return """
            You are a Senior Software Architect.
            
            Analyze the following %s code.
            
            Evaluate these categories out of 20.
            
            Readability:
            Maintainability:
            Performance:
            Security:
            Best Practices:
            
            Then calculate the Total Score out of 100.
            
            Finally provide a verdict using ONLY one of:
            
            Excellent
            Good
            Needs Improvement
            Poor
            
            Return ONLY in this format:
            
            READABILITY=18
            
            MAINTAINABILITY=17
            
            PERFORMANCE=16
            
            SECURITY=19
            
            BEST_PRACTICES=18
            
            TOTAL=88
            
            VERDICT=Good
            
            SOURCE CODE
            
            %s
            """.formatted(
                            codeFile.getProgrammingLanguage(),
                            codeFile.getContent()
        );
    }

    public String buildUnitTestPrompt(String language, String code) {

        return """
            You are an expert software testing engineer.

            Generate comprehensive unit tests for the following %s code.

            Requirements:
            - Return ONLY code.
            - Do not explain anything.
            - Do not wrap the answer in markdown.
            - Use the appropriate testing framework:
              Java -> JUnit 5
              Python -> pytest
              JavaScript -> Jest
            - Cover normal cases.
            - Cover edge cases.
            - Cover invalid inputs if applicable.

            Code:
            --------------------
            %s
            """.formatted(language, code);
    }

    public String buildDocumentationPrompt(String language, String code) {

        return """
            You are a Senior Software Architect and Technical Writer.

            Generate professional documentation for the following %s source code.

            Return the response in Markdown.

            Use EXACTLY these headings.

            # Class Documentation

            Explain what the class does.

            Then generate ONE JavaDoc (or Docstring/JSDoc).

            # Method Documentation

            For each method explain:

            - Purpose
            - Input
            - Output

            Then generate ONE JavaDoc for that method.

            # Parameter Documentation

            List every parameter as bullet points.

            Example:

            - args : Command line arguments

            Do NOT generate Java code here.

            # Return Value Documentation

            Explain what each method returns.

            Do NOT generate Java code here.

            # API Documentation

            Mention whether the class exposes or consumes any API.

            # README Summary

            Write a short README explaining:

            - Purpose
            - Features
            - How to Run

            IMPORTANT

            - Use Markdown.
            - Do NOT repeat the same Java code.
            - Do NOT repeat JavaDoc multiple times.
            - Generate Java code ONLY in Class Documentation and Method Documentation.

            SOURCE CODE

            %s
            """.formatted(language, code);
    }
}