import express from "express";
import {
  createContact,
  createPropertyEstimate,
  createPropertyInquiry,
} from "../controllers/property.controllers.js";

const router = express.Router();

router.post("/contact-form", createContact);

router.post("/property-estimate", createPropertyEstimate);

router.post("/property-enquiry", createPropertyInquiry);

export default router;
