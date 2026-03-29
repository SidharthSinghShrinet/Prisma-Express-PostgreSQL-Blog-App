import { prisma } from "../lib/prisma.js";

const createBlog = async (req, res) => {
  try {
    const { id } = req.user;
    const { title, description } = req.body;
    if (!title || !description) {
      throw new Error("Please fill the title and description");
    }
    const blog = await prisma.blog.create({
      data: {
        title,
        description,
        userId: id,
      },
    });
    res.status(201).json({
      success: true,
      message: "Blog created successfully",
      blog,
    });
  } catch (error) {
    console.log("Error occured while creating blog:", error);
    res.status(400).json({
      success: false,
      message: error.message || "Error occurred while creating blog",
    });
  }
};

const findAllBlogs = async (req, res) => {
  try {
    const allBlogs = await prisma.blog.findMany();
    if (allBlogs.length === 0) {
      res.status(404).json({
        success: true,
        message: "No blogs found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Blogs fetched successfully",
      blogs: allBlogs,
    });
  } catch (error) {
    console.log("Error occured while fetching blogs:", error);
    res.status(400).json({
      success: false,
      message: "Error occurred while fetching blogs",
    });
  }
};

const findBlogById = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await prisma.blog.findUnique({
      where: {
        id: parseInt(id),
      },
    });
    if (!blog) {
      res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Blog fetched successfully",
      blog,
    });
  } catch (error) {
    console.log("Error occured while fetching blog:", error);
    res.status(400).json({
      success: false,
      message: "Error occurred while fetching blog",
    });
  }
};

const updateBlogById = async (req, res) => {
  try {
    const { id } = req.user;
    const { id: blogId } = req.params;
    const { title, description } = req.body;
    const existingBlog = await prisma.blog.findUnique({
      where: {
        id: parseInt(blogId),
        userId: parseInt(id),
      },
    });
    if (!existingBlog) {
      res.status(404).json({
        success: false,
        message: "Blog not found or you are not authorized to update this blog",
      });
    }
    const updatedBlog = await prisma.blog.update({
      where: {
        id: parseInt(blogId),
        userId: parseInt(id),
      },
      data: {
        title: title,
        description: description,
      },
    });
    if (!updatedBlog) {
      throw new Error("Error came during updating blog");
    }
    res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      blog: updatedBlog,
    });
  } catch (error) {
    console.log("Error occured while updating blog:", error);
    res.status(400).json({
      success: false,
      message: "Error occurred while updating blog",
    });
  }
};

const deleteBlogById = async (req, res) => {
  try {
    const { id } = req.user;
    const { id: blogId } = req.params;
    const existingBlog = await prisma.blog.findUnique({
      where: {
        id: parseInt(blogId),
        userId: parseInt(id),
      },
    });
    if (!existingBlog) {
      res.status(404).json({
        success: false,
        message: "Blog not found or you are not authorized to delete this blog",
      });
    }
    const deletedBlog = await prisma.blog.delete({
      where: {
        id: parseInt(blogId),
        userId: parseInt(id),
      },
    });
    if (!deletedBlog) {
      throw new Error("Error came during deleting blog");
    }
    res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
    });
  } catch (error) {
    console.log("Error occured while deleting blog:", error);
    res.status(400).json({
      success: false,
      message: "Error occurred while deleting blog",
    });
  }
};

const createBlogs = async (req, res) => {
  try {
    const { id } = req.user;
    const { blogs } = req.body;
    const createdBlogs = await prisma.blog.createMany({
      data: blogs.map((blog) => ({ ...blog, userId: id })),
    });
    if (!createdBlogs) {
      throw new Error("Error came during creating blogs");
    }
    res.status(201).json({
      success: true,
      message: "Blogs created successfully",
      blogs: createdBlogs,
    });
  } catch (error) {
    console.log("Error occured while creating blogs:", error);
    res.status(400).json({
      success: false,
      message: "Error occurred while creating blogs",
    });
  }
};

export {
  createBlog,
  findAllBlogs,
  findBlogById,
  updateBlogById,
  deleteBlogById,
  createBlogs,
};
