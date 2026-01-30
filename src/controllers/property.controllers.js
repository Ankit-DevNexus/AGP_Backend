import { Contact } from "../model/contact.model.js";
import PropertyEstimate from "../model/propertyModel.js";
import PropertyInquiry from "../model/propertyInquiry.model.js";
import { sendMail } from "../utils/sendMail.js";

export const createPropertyEstimate = async (req, res) => {
  try {
    let { contactId, registered, timeline, area, unit, floors, convertedArea } =
      req.body;

    // Validation

    if (
      !contactId ||
      !registered ||
      !timeline ||
      !area ||
      !unit ||
      !floors ||
      !convertedArea
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const isContactExist = await Contact.findById(contactId);

    if (!isContactExist) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      });
    }

    const savedRecord = {
      registered,
      timeline,
      area,
      unit,
      floors,
      convertedArea,
    };

    // Example with DB:
    const isRecordSaved = await PropertyEstimate.create(savedRecord);

    if (!isRecordSaved) {
      return res.status(500).json({
        success: false,
        message: "Failed to save property estimate",
      });
    }

    isContactExist.propertyId = isRecordSaved._id;
    await isContactExist.save();

    return res.status(201).json({
      success: true,
      message: "Property estimate saved successfully",
      data: savedRecord,
    });
  } catch (error) {
    console.error("Create Property Estimate Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const createContact = async (req, res) => {
  try {
    const { name, phone, message } = req.body;

    // Basic validation
    if (!name || !phone) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const newContact = await Contact.create({
      name,
      phone,
      message: message || "",
    });

    if (!newContact) {
      return res.status(500).json({
        success: false,
        message: "Failed to create contact",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Contact saved successfully",
      data: newContact,
    });
  } catch (error) {
    console.error("Create Contact Error:", error);
    return res.status(500).json({
      success: false,
      error,
      message: error.message,
    });
  }
};

export const createPropertyInquiry = async (req, res) => {
  try {
    let { name, email, place, purpose, area, unit, floors, convertedArea } =
      req.body;

    // ------------------
    // 🔍 Required fields
    // ------------------

    if (
      !name ||
      !email ||
      !place ||
      !purpose ||
      !area ||
      !unit ||
      !floors ||
      !convertedArea
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // ------------------
    // 📧 Email validation
    // ------------------

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    // ------------------
    // 🔢 Numeric parsing
    // ------------------

    area = Number(area);
    floors = Number(floors);

    if (Number.isNaN(area) || area <= 0) {
      return res.status(400).json({
        success: false,
        message: "Area must be a positive number",
      });
    }

    if (!Number.isInteger(floors) || floors <= 0) {
      return res.status(400).json({
        success: false,
        message: "Floors must be a positive integer",
      });
    }

    // ------------------
    // 📐 Extract convertedArea + unit
    // ------------------

    const match = convertedArea.match(/([\d.]+)\s*(\w+)/);

    if (!match) {
      return res.status(400).json({
        success: false,
        message: "Invalid convertedArea format",
      });
    }

    const numericConvertedArea = Number(match[1]);
    const convertedUnit = match[2];

    if (Number.isNaN(numericConvertedArea)) {
      return res.status(400).json({
        success: false,
        message: "Invalid converted area value",
      });
    }

    // ------------------
    // 💾 Save to DB
    // ------------------

    const record = await PropertyInquiry.create({
      name,
      email,
      place,
      purpose,
      area,
      unit,
      floors,
      convertedArea: numericConvertedArea,
      convertedUnit,
    });

    // ------------------
    // 📧 Send Email to Admin
    // ------------------

    await sendMail({
      to: process.env.ADMIN_MAIL,
      subject: "New Property Inquiry Submitted",
      html: `
    <h2>New Inquiry</h2>
    <p><b>Name:</b> ${name}</p>
    <p><b>Email:</b> ${email}</p>
    <p><b>Place:</b> ${place}</p>
    <p><b>Purpose:</b> ${purpose}</p>
    <p><b>Area:</b> ${area} ${unit}</p>
    <p><b>Converted:</b> ${numericConvertedArea} ${convertedUnit}</p>
    <p><b>Floors:</b> ${floors}</p>
  `,
    });

    await sendMail({
      to: email,
      subject: "We received your inquiry",
      html: `
    <h3>Thanks ${name},</h3>
    <p>We’ve received your request for a ${purpose} property in ${place}.</p>
    <p>Our team will contact you soon.</p>
  `,
    });

    return res.status(201).json({
      success: true,
      message: "Property inquiry saved successfully",
      data: record,
    });
  } catch (error) {
    console.error("Create Property Inquiry Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
