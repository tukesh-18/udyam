// backend/routes/udyamRoutes.js
const express = require("express");
const router = express.Router();

// Send scraped form schema for frontend
router.get("/", (req, res) => {
  res.json({
    step1: [
      {
        label: "1. Aadhaar Number/ आधार संख्या",
        type: "text",
        name: "ctl00$ContentPlaceHolder1$txtadharno",
        maxlength: 12,
        required: false,
        pattern: null,
        options: null
      },
      {
        label: "2. Name of Entrepreneur / उद्यमी का नाम",
        type: "text",
        name: "ctl00$ContentPlaceHolder1$txtownername",
        maxlength: 100,
        required: false,
        pattern: null,
        options: null
      }
    ],
    step2: [
      {
        label: "3. Type of Organisation / संगठन के प्रकार",
        type: "select",
        name: "type_of_organisation",
        required: true,
        options: [
          "Proprietary / एकल स्वामित्व",
          "Hindu Undivided Family / हिंदू अविभाजित परिवार (एचयूएफ)",
          "Partnership / पार्टनरशिप",
          "Co-Operative / सहकारी",
          "Private Limited Company / प्राइवेट लिमिटेड कंपनी",
          "Public Limited Company / पब्लिक लिमिटेड कंपनी",
          "Self Help Group / स्वयं सहायता समूह",
          "Limited Liability Partnership / सीमित दायित्व भागीदारी",
          "Society / सोसाइटी",
          "Trust / ट्रस्ट",
          "Others / अन्य"
        ]
      },
      {
        label: "4.1 PAN / पैन",
        type: "text",
        name: "pan_number",
        maxlength: 10,
        required: true,
        pattern: "[A-Z]{5}[0-9]{4}[A-Z]{1}",
        options: null
      },
      {
        label: "4.1.1 Name of PAN Holder / पैन धारक का नाम",
        type: "text",
        name: "pan_holder_name",
        maxlength: 100,
        required: true,
        pattern: null,
        options: null
      },
      {
        label: "4.1.2 DOB or DOI as per PAN / पैन के अनुसार जन्म तिथि या निगमण तिथि",
        type: "date",
        name: "dob_or_doi_as_per_pan",
        required: true,
        pattern: null,
        options: null
      }
    ]
  });
});

module.exports = router;
