const puppeteer = require("puppeteer");
const fs = require("fs");
const path = require("path");

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  console.log("Opening Udyam Registration page...");
  await page.goto("https://udyamregistration.gov.in/UdyamRegistration.aspx", {
    waitUntil: "networkidle2",
  });

  // Function to scrape inputs & labels
  const scrapeFields = async () => {
    return await page.evaluate(() => {
      const fields = [];
      document.querySelectorAll("input, select, textarea").forEach((el) => {
        const labelEl =
          el.closest("div")?.querySelector("label") ||
          el.closest("td")?.querySelector("label");
        const label = labelEl ? labelEl.innerText.trim() : null;

        // Skip hidden or irrelevant inputs
        if (!label || el.type === "hidden" || el.style.display === "none") return;

        fields.push({
          label,
          type: el.tagName.toLowerCase() === "select" ? "select" : el.type || "text",
          name: el.name || null,
          maxlength: el.maxLength > 0 ? el.maxLength : null,
          required: el.required || false,
          pattern: el.pattern || null,
          options:
            el.tagName.toLowerCase() === "select"
              ? Array.from(el.options).map((opt) => opt.text.trim())
              : null,
        });
      });
      return fields;
    });
  };

  console.log("Scraping Step 1 fields...");
  const step1Fields = await scrapeFields();

  // TODO: If Step 2 requires clicking or navigation, simulate that
  // Example: Click "Validate & Generate OTP" then wait for Step 2 section to load
  console.log("Moving to Step 2...");
  // Here you would interact with the page if Step 2 loads dynamically

  const step2Fields = []; // For now keep empty, will populate with same logic after navigation

  const scrapedData = [
  {
    stepName: "Step 1",
    fields: step1Fields
  },
  {
    stepName: "Step 2", 
    fields: step2Fields
  }
];

    const filePath = path.join(__dirname, "../Frontend/udyam-assign/src/assets/udyam_form.json");

    fs.writeFileSync(filePath, JSON.stringify(scrapedData, null, 2), "utf-8");


  console.log("✅ Scraping complete. Data saved to udyam_form.json");

  await browser.close();
})();
