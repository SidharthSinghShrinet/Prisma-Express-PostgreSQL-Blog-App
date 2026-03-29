import { Router } from "express";
import {
  createBlog,
  createBlogs,
  deleteBlogById,
  findAllBlogs,
  findBlogById,
  updateBlogById,
} from "../controllers/blog.controller.js";

const router = Router();

router.post("/create", createBlog);
router.get("/all-blogs", findAllBlogs);
router.get("/:id", findBlogById);
router.patch("/:id", updateBlogById);
router.delete("/:id", deleteBlogById);
router.post("/create-blogs", createBlogs);

export default router;
