import fs from "fs";
import path from "path";
import Resume from "../models/ResumeModel.js";
import upload from "../middleware/uploadMiddleware.js"

export const uploadResumeImages = async(req,res) => {

  try {
    upload.fields([{name : "thumbnail"},{name : "profileImages"}])
    (req,res,async (err) => {
      if(err) {
        return res.status(400).json({message : "file uploaded fail",error : err.message});
      }
      const resumeId = req.params.id;
      const resume = await Resume.findOne({ _id : resumeId,userId : req.user._id});

      if(!resume) {
        return res.status(404).json({message : "resume not found or unauthorized"});
      }

      //use process cwd to locate uploads folder
      const uploadFolder = path.join(process.cwd(),"uploads");
      const baseUrl = `${req.protocol}://${req.get("host")}`;

      const newThumbnail  = req.files.thumbnail?.[0];
      const newProfileImages = req.files.profileImages?.[0];

      if(newThumbnail) {
        if(resume.thumbnailLink) {
          const oldThumbnail = path.join(uploadFolder,path.basename(resume.thumbnailLink));

          if(fs.existsSync(oldThumbnail)) {
            // Use synchronous unlink to avoid missing callback error and ensure deletion
            fs.unlinkSync(oldThumbnail);
          }

        }
        resume.thumbnailLink = `${baseUrl}/uploads/${newThumbnail.filename}`;

      }
      //same for profile preview images
      if(newProfileImages) {
        if(resume.profileInfo.profilePreviewUrl) {
          const oldProfile = path.join(uploadFolder,path.basename(resume.profileInfo.profilePreviewUrl));

          
          if(fs.existsSync(oldProfile)) {
            fs.unlinkSync(oldProfile);
          }
        }
          resume.profileInfo.profilePreviewUrl = `${baseUrl}/uploads/${newProfileImages.filename}`

      }

      await resume.save();
      res.status(200).json({message : "image uploaded successFully",thumbnailLink : resume.thumbnailLink,profilePreviewUrl : resume.profileInfo.profilePreviewUrl});

    })

  }
  catch(error) {
     console.log("error uploading images : ",error);
     res.status(500).json({
      message : "failed to upload image",
      error : error.message,
     })
  }
}