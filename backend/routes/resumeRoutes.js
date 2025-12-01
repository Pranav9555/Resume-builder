import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { createResume, deleteResume, getResumeById, getUserResume, updatedResume } from "../controller/ResumeController.js";
import { uploadResumeImages } from "../controller/uploadImages.js";

const resumeRoutes = express.Router();


resumeRoutes.post("/",protect,createResume);

resumeRoutes.get("/",protect,getUserResume);

resumeRoutes.get("/:id",protect,getResumeById);

resumeRoutes.put("/:id",protect,updatedResume);

resumeRoutes.put("/:id/upload-images",protect,uploadResumeImages);

resumeRoutes.delete("/:id",protect,deleteResume);


export default resumeRoutes;