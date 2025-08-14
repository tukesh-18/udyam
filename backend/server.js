const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { PrismaClient } = require("@prisma/client");
const formSchema = require("./data/form.json");

const prisma = new PrismaClient();
const app = express();
app.use(cors());
app.use(bodyParser.json());

// 1️⃣ GET form structure
app.get("/api/form", (req, res) => {
    res.json(formSchema);
});

// 2️⃣ POST submission for Step 1

app.post("/api/submit-step1", async (req, res) => {
    try {
        const data = req.body;

        // Check required fields
        if (!data["ctl00$ContentPlaceHolder1$txtadharno"]) {
            return res.status(400).json({ error: "Aadhaar number is required" });
        }
        if (!data["ctl00$ContentPlaceHolder1$txtownername"]) {
            return res.status(400).json({ error: "Entrepreneur name is required" });
        }

        // Save data using Prisma
        const savedStep1 = await prisma.Step1Submission.create({
            data: {
                aadhaar_number: data["ctl00$ContentPlaceHolder1$txtadharno"],
                entrepreneur_name: data["ctl00$ContentPlaceHolder1$txtownername"]
            }
        });

        res.status(200).json({ message: "Step 1 submitted successfully", step1Id: savedStep1.id });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message || "Server error" });
    }
});



// 3️⃣ POST submission for Step 2
app.post("/api/submit-step2", async (req, res) => {
    try {
        const step2Fields = formSchema.step2;
        const data = req.body;

        // step1Id must be sent from frontend
        if (!data.step1Id) {
            return res.status(400).json({ error: "step1Id is required to link Step 2" });
        }

        // Validate Step 2 fields
        for (const field of step2Fields) {
            const value = data[field.name];
            if (field.required && !value) {
                return res.status(400).json({ error: `${field.label} is required` });
            }
            if (field.maxlength && value?.length > field.maxlength) {
                return res.status(400).json({ error: `${field.label} exceeds max length` });
            }
            if (field.pattern && value && !new RegExp(field.pattern).test(value)) {
                return res.status(400).json({ error: `${field.label} format is invalid` });
            }
        }

        // Save Step 2 data linked to Step 1
        const savedStep2 = await prisma.Step2Submission.create({
            data: {
                step1Id: data.step1Id,
                type_of_organisation: data.type_of_organisation,
                pan_number: data.pan_number,
                pan_holder_name: data.pan_holder_name,
                dob_or_doi_as_per_pan: new Date(data.dob_or_doi_as_per_pan)
            }
        });

        res.json({ message: "Step 2 submitted successfully", data: savedStep2 });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message || "Server error" });
    }
});
module.exports = app;
app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));
