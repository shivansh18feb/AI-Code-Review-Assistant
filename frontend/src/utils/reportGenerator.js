import html2pdf from "html2pdf.js";

export const generateCombinedReportPdf = (data) => {
  // Create a container element dynamically for PDF generation
  const element = document.createElement("div");
  element.style.fontFamily = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  element.style.color = "#2d3748";
  element.style.padding = "20px";
  element.style.maxWidth = "800px";
  element.style.margin = "0 auto";
  element.style.backgroundColor = "#ffffff";

  // Helper to get score badge colors
  const getScoreColor = (score) => {
    if (score >= 80) return "#2f855a"; // green
    if (score >= 50) return "#dd6b20"; // orange
    return "#c53030"; // red
  };

  const checkstyleIssues = data.checkstyle?.issues || [];
  const pmdIssues = data.pmd?.issues || [];
  const spotbugsIssues = data.spotBugs?.issues || [];

  const checkstyleCount = checkstyleIssues.length;
  const pmdCount = pmdIssues.length;
  const spotbugsCount = spotbugsIssues.length;
  const totalStaticIssues = checkstyleCount + pmdCount + spotbugsCount;

  // Cover Page
  element.innerHTML = `
    <!-- COVER PAGE -->
    <div style="page-break-after: always; padding: 40px 20px; text-align: center; border: 2px solid #edf2f7; border-radius: 12px; margin-bottom: 40px; min-height: 1000px; display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div style="font-size: 60px; margin-bottom: 20px;">🤖</div>
        <h1 style="font-size: 32px; font-weight: 800; color: #1a365d; margin: 0 0 10px 0;">AI Code Review Assistant</h1>
        <p style="font-size: 16px; color: #718096; margin-bottom: 40px;">Comprehensive Code Quality & Static Analysis Report</p>
      </div>

      <div style="background-color: #f7fafc; border-radius: 10px; padding: 25px; margin: 40px 0; text-align: left; border-left: 5px solid #3182ce;">
        <h3 style="margin-top: 0; color: #2b6cb0; font-size: 18px;">📄 File Details</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 6px 0; font-weight: bold; width: 40%;">File Name:</td>
            <td style="padding: 6px 0; color: #4a5568;">${data.fileName || "N/A"}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; font-weight: bold;">Language:</td>
            <td style="padding: 6px 0; color: #4a5568;">${data.programmingLanguage || "N/A"}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; font-weight: bold;">Analyzed At:</td>
            <td style="padding: 6px 0; color: #4a5568;">${new Date(data.analyzedAt).toLocaleString()}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; font-weight: bold;">Total Issues Found:</td>
            <td style="padding: 6px 0; color: ${totalStaticIssues > 0 ? '#e53e3e' : '#38a169'}; font-weight: bold;">
              ${totalStaticIssues} issues
            </td>
          </tr>
        </table>
      </div>

      <!-- Overall Quality Score Summary -->
      ${data.qualityScore ? `
      <div style="margin-top: 20px;">
        <h3 style="font-size: 20px; color: #2d3748; margin-bottom: 15px;">📊 Overall Quality Score</h3>
        <div style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
          <div style="background-color: ${getScoreColor(data.qualityScore.totalScore)}; color: white; border-radius: 50%; width: 120px; height: 120px; display: flex; flex-direction: column; justify-content: center; align-items: center; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <span style="font-size: 28px; font-weight: bold;">${data.qualityScore.totalScore}</span>
            <span style="font-size: 10px; text-transform: uppercase; tracking: 1px;">Overall</span>
          </div>
          
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; text-align: left; font-size: 13px;">
            <div style="padding: 6px 12px; background: #edf2f7; border-radius: 6px;">
              <strong>Readability:</strong> ${data.qualityScore.readability}/100
            </div>
            <div style="padding: 6px 12px; background: #edf2f7; border-radius: 6px;">
              <strong>Security:</strong> ${data.qualityScore.security}/100
            </div>
            <div style="padding: 6px 12px; background: #edf2f7; border-radius: 6px;">
              <strong>Performance:</strong> ${data.qualityScore.performance}/100
            </div>
            <div style="padding: 6px 12px; background: #edf2f7; border-radius: 6px;">
              <strong>Best Practices:</strong> ${data.qualityScore.bestPractices}/100
            </div>
          </div>
        </div>
        <p style="font-size: 14px; font-weight: bold; margin-top: 15px; color: #4a5568;">
          Verdict: <span style="color: ${getScoreColor(data.qualityScore.totalScore)}; font-size: 16px;">${data.qualityScore.verdict || "N/A"}</span>
        </p>
      </div>
      ` : ''}

      <div style="font-size: 12px; color: #a0aec0; margin-top: auto; padding-top: 40px;">
        Generated automatically by AI Code Review Assistant.
      </div>
    </div>

    <!-- COMPLEXITY ANALYSIS -->
    ${data.complexity ? `
    <div style="page-break-after: always; padding: 20px 0;">
      <h2 style="font-size: 22px; border-bottom: 2px solid #3182ce; padding-bottom: 8px; color: #1a365d;">📈 Complexity Metrics</h2>
      <table style="width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 14px;">
        <tr style="background-color: #f7fafc; border-bottom: 1px solid #edf2f7;">
          <th style="padding: 10px; text-align: left; font-weight: bold;">Metric Name</th>
          <th style="padding: 10px; text-align: right; font-weight: bold;">Value</th>
        </tr>
        <tr style="border-bottom: 1px solid #edf2f7;">
          <td style="padding: 10px;">Lines of Code (LOC)</td>
          <td style="padding: 10px; text-align: right; font-weight: bold;">${data.complexity.linesOfCode}</td>
        </tr>
        <tr style="border-bottom: 1px solid #edf2f7;">
          <td style="padding: 10px;">Number of Classes</td>
          <td style="padding: 10px; text-align: right; font-weight: bold;">${data.complexity.numberOfClasses}</td>
        </tr>
        <tr style="border-bottom: 1px solid #edf2f7;">
          <td style="padding: 10px;">Number of Methods</td>
          <td style="padding: 10px; text-align: right; font-weight: bold;">${data.complexity.numberOfMethods}</td>
        </tr>
        <tr style="border-bottom: 1px solid #edf2f7;">
          <td style="padding: 10px;">Average Method Length (lines)</td>
          <td style="padding: 10px; text-align: right; font-weight: bold;">${data.complexity.averageMethodLength}</td>
        </tr>
        <tr style="border-bottom: 1px solid #edf2f7;">
          <td style="padding: 10px;">Cyclomatic Complexity</td>
          <td style="padding: 10px; text-align: right; font-weight: bold; color: ${data.complexity.cyclomaticComplexity > 15 ? '#e53e3e' : '#2f855a'};">
            ${data.complexity.cyclomaticComplexity}
          </td>
        </tr>
        <tr style="border-bottom: 1px solid #edf2f7;">
          <td style="padding: 10px;">Maintainability Index</td>
          <td style="padding: 10px; text-align: right; font-weight: bold; color: ${data.complexity.maintainabilityIndex < 65 ? '#e53e3e' : '#2f855a'};">
            ${data.complexity.maintainabilityIndex}
          </td>
        </tr>
      </table>
    </div>
    ` : ''}

    <!-- AI DETAILED REVIEW -->
    ${data.aiReview ? `
    <div style="page-break-after: always; padding: 20px 0;">
      <h2 style="font-size: 22px; border-bottom: 2px solid #3182ce; padding-bottom: 8px; color: #1a365d;">🤖 AI Code Review Findings</h2>
      <div style="white-space: pre-wrap; font-size: 13px; line-height: 1.6; color: #4a5568; margin-top: 15px; padding: 15px; background-color: #f7fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
        ${data.aiReview}
      </div>
    </div>
    ` : ''}

    <!-- STATIC ANALYSIS: CHECKSTYLE -->
    <div style="${(pmdCount > 0 || spotbugsCount > 0) ? 'page-break-after: always;' : ''} padding: 20px 0;">
      <h2 style="font-size: 22px; border-bottom: 2px solid #4a5568; padding-bottom: 8px; color: #1a365d;">🔍 Checkstyle Report</h2>
      ${checkstyleCount === 0 ? `
        <div style="padding: 12px; background-color: #f0fff4; border-left: 4px solid #38a169; color: #276749; margin-top: 15px; font-size: 14px;">
          ✅ No Checkstyle style violations detected.
        </div>
      ` : `
        <table style="width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 12px;">
          <thead>
            <tr style="background-color: #2d3748; color: white;">
              <th style="padding: 8px; text-align: left; border: 1px solid #4a5568;">Line</th>
              <th style="padding: 8px; text-align: left; border: 1px solid #4a5568;">Col</th>
              <th style="padding: 8px; text-align: left; border: 1px solid #4a5568;">Severity</th>
              <th style="padding: 8px; text-align: left; border: 1px solid #4a5568;">Violation Message</th>
            </tr>
          </thead>
          <tbody>
            ${checkstyleIssues.map(issue => `
              <tr style="border-bottom: 1px solid #e2e8f0;">
                <td style="padding: 8px; border: 1px solid #e2e8f0;">${issue.line}</td>
                <td style="padding: 8px; border: 1px solid #e2e8f0;">${issue.column}</td>
                <td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold; color: ${issue.severity === 'error' ? '#c53030' : '#dd6b20'};">
                  ${issue.severity}
                </td>
                <td style="padding: 8px; border: 1px solid #e2e8f0;">${issue.message}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `}
    </div>

    <!-- STATIC ANALYSIS: PMD -->
    ${pmdCount > 0 || pmdIssues.length > 0 ? `
    <div style="${spotbugsCount > 0 ? 'page-break-after: always;' : ''} padding: 20px 0;">
      <h2 style="font-size: 22px; border-bottom: 2px solid #dd6b20; padding-bottom: 8px; color: #1a365d;">🔍 PMD Clean Code Rules</h2>
      <table style="width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 12px;">
        <thead>
          <tr style="background-color: #dd6b20; color: white;">
            <th style="padding: 8px; text-align: left; border: 1px solid #dd6b20; width: 10%;">Line</th>
            <th style="padding: 8px; text-align: left; border: 1px solid #dd6b20; width: 25%;">Rule / Pattern</th>
            <th style="padding: 8px; text-align: left; border: 1px solid #dd6b20; width: 15%;">Priority</th>
            <th style="padding: 8px; text-align: left; border: 1px solid #dd6b20; width: 50%;">Description</th>
          </tr>
        </thead>
        <tbody>
          ${pmdIssues.map(issue => `
            <tr style="border-bottom: 1px solid #e2e8f0;">
              <td style="padding: 8px; border: 1px solid #e2e8f0;">${issue.line}</td>
              <td style="padding: 8px; border: 1px solid #e2e8f0;"><code>${issue.rule || "N/A"}</code></td>
              <td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold; color: ${issue.priority <= 2 ? '#c53030' : '#4a5568'};">
                ${issue.priority}
              </td>
              <td style="padding: 8px; border: 1px solid #e2e8f0;">${issue.description || "N/A"}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
    ` : `
    <div style="${spotbugsCount > 0 ? 'page-break-after: always;' : ''} padding: 20px 0;">
      <h2 style="font-size: 22px; border-bottom: 2px solid #dd6b20; padding-bottom: 8px; color: #1a365d;">🔍 PMD Clean Code Rules</h2>
      <div style="padding: 12px; background-color: #f0fff4; border-left: 4px solid #38a169; color: #276749; margin-top: 15px; font-size: 14px;">
        ✅ No PMD rule violations detected.
      </div>
    </div>
    `}

    <!-- STATIC ANALYSIS: SPOTBUGS -->
    <div style="padding: 20px 0;">
      <h2 style="font-size: 22px; border-bottom: 2px solid #e53e3e; padding-bottom: 8px; color: #1a365d;">🐛 SpotBugs Bug Scanner</h2>
      ${spotbugsCount === 0 ? `
        <div style="padding: 12px; background-color: #f0fff4; border-left: 4px solid #38a169; color: #276749; margin-top: 15px; font-size: 14px;">
          ✅ No potential bugs scanner recommendations.
        </div>
      ` : `
        <table style="width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 12px;">
          <thead>
            <tr style="background-color: #e53e3e; color: white;">
              <th style="padding: 8px; text-align: left; border: 1px solid #e53e3e;">Category</th>
              <th style="padding: 8px; text-align: left; border: 1px solid #e53e3e;">Priority</th>
              <th style="padding: 8px; text-align: left; border: 1px solid #e53e3e;">Type</th>
              <th style="padding: 8px; text-align: left; border: 1px solid #e53e3e;">Message</th>
            </tr>
          </thead>
          <tbody>
            ${spotbugsIssues.map(issue => `
              <tr style="border-bottom: 1px solid #e2e8f0;">
                <td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold; color: #c53030;">${issue.category || "N/A"}</td>
                <td style="padding: 8px; border: 1px solid #e2e8f0;">${issue.priority || "N/A"}</td>
                <td style="padding: 8px; border: 1px solid #e2e8f0;"><code>${issue.type || "N/A"}</code></td>
                <td style="padding: 8px; border: 1px solid #e2e8f0;">${issue.message || "N/A"}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `}
    </div>
  `;

  // Output formatting settings
  const opt = {
    margin: 10,
    filename: `CodeReview-Report-${data.fileName.replace(/\.[^/.]+$/, "")}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
  };

  // Convert HTML to PDF and trigger download
  html2pdf().from(element).set(opt).save();
};
