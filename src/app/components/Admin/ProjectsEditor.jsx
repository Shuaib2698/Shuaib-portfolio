"use client";
import { useState, useEffect, useRef } from "react";
import { FiUpload, FiImage, FiX, FiSave, FiPlus, FiTrash2 } from "react-icons/fi";
import { portfolioData as defaultData } from "@/app/data/portfolioData";

const ProjectsEditor = () => {
  const [projects, setProjects] = useState(defaultData.projects);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadingIndex, setUploadingIndex] = useState(null);
  const [saving, setSaving] = useState(false);
  const fileInputRefs = useRef({});

  useEffect(() => {
    fetch("/api/portfolio", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.projects) setProjects(data.projects);
      })
      .catch((err) => console.error("Error loading projects:", err));
  }, []);

  const saveChanges = async (nextProjects = projects, silent = false) => {
    setSaving(true);
    try {
      const response = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section: "projects", data: nextProjects }),
      });

      if (response.ok) {
        if (!silent) alert("Projects saved to server successfully!");
      } else {
        const err = await response.json();
        alert(err.error || "Failed to save. Please log in again.");
      }
    } catch (error) {
      console.error("Save error:", error);
      alert("Network error while saving projects.");
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (projectIndex, file) => {
    if (!file) return;

    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"];
    if (!validTypes.includes(file.type)) {
      alert("Please upload a valid image file (JPEG, PNG, WebP, GIF)");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5MB");
      return;
    }

    setUploading(true);
    setUploadingIndex(projectIndex);
    setUploadProgress(15);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => (prev >= 85 ? 85 : prev + 15));
      }, 120);

      const response = await fetch("/api/admin/upload-image", {
        method: "POST",
        body: formData,
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      const data = await response.json();

      if (response.ok && data.url) {
        const updatedProjects = [...projects];
        updatedProjects[projectIndex] = {
          ...updatedProjects[projectIndex],
          image: data.url,
        };
        setProjects(updatedProjects);
        await saveChanges(updatedProjects, true);
        alert("Project image uploaded and saved!");
      } else {
        throw new Error(data.error || "Upload failed");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert(error.message || "Failed to upload image.");
    } finally {
      setTimeout(() => {
        setUploadProgress(0);
        setUploading(false);
        setUploadingIndex(null);
      }, 400);
    }
  };

  const handleAddProject = () => {
    setProjects((prev) => [
      {
        id: Date.now(),
        title: "",
        description: "",
        image: "",
        tag: ["All", "Web"],
        gitUrl: "https://github.com/Shuaib2698",
        previewUrl: "",
      },
      ...prev,
    ]);
  };

  const handleProjectChange = (index, field, value) => {
    const updatedProjects = [...projects];
    updatedProjects[index] = { ...updatedProjects[index], [field]: value };
    setProjects(updatedProjects);
  };

  const handleTagChange = (index, tag, isChecked) => {
    const updatedProjects = [...projects];
    const currentTags = updatedProjects[index].tag || ["All"];
    if (isChecked) {
      if (!currentTags.includes(tag)) {
        updatedProjects[index].tag = [...currentTags, tag];
      }
    } else {
      updatedProjects[index].tag = currentTags.filter((t) => t !== tag);
    }
    setProjects(updatedProjects);
  };

  const removeProject = (index) => {
    if (window.confirm("Are you sure you want to remove this project?")) {
      const updatedProjects = [...projects];
      updatedProjects.splice(index, 1);
      setProjects(updatedProjects);
    }
  };

  return (
    <div className="section-box p-6 sm:p-8">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <h2 className="text-2xl font-bold text-[rgb(var(--primary-color))]">
          Edit Projects
        </h2>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleAddProject}
            className="px-4 py-2 bg-purple-900/60 border border-purple-400/30 text-purple-100 rounded-full hover:border-[rgb(var(--primary-color))] flex items-center gap-2 text-sm font-semibold"
          >
            <FiPlus /> Add Project
          </button>
          <button
            type="button"
            onClick={() => saveChanges(projects)}
            disabled={saving}
            className="px-5 py-2 bg-[rgb(var(--primary-color))] text-[#130d1f] font-bold rounded-full hover:brightness-110 flex items-center gap-2 text-sm disabled:opacity-50"
          >
            <FiSave /> {saving ? "Saving..." : "Save All"}
          </button>
        </div>
      </div>

      {projects.map((project, projectIndex) => (
        <div
          key={project.id || projectIndex}
          className="mb-8 p-6 border border-purple-400/20 rounded-2xl bg-[#19112b]/70"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-white">
              Project #{projectIndex + 1} {project.title ? `— ${project.title}` : ""}
            </h3>
            <button
              type="button"
              onClick={() => removeProject(projectIndex)}
              className="px-3 py-1.5 bg-red-600/80 rounded-xl text-xs font-semibold hover:bg-red-600 text-white flex items-center gap-1.5"
            >
              <FiTrash2 /> Remove
            </button>
          </div>

          {/* Image Upload Section */}
          <div className="mb-6">
            <label className="block text-sm mb-3 font-medium text-purple-200">
              Project Image
            </label>

            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="w-48 h-40 border-2 border-dashed border-purple-400/30 rounded-xl overflow-hidden bg-[#130d1f] flex items-center justify-center relative">
                {project.image ? (
                  <>
                    <img
                      src={project.image}
                      alt="Project preview"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleProjectChange(projectIndex, "image", "")}
                      className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full hover:bg-red-700"
                      title="Remove image"
                    >
                      <FiX size={14} />
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center text-purple-300/50">
                    <FiImage size={36} />
                    <p className="text-xs mt-2">No image</p>
                  </div>
                )}
              </div>

              <div className="flex-1 w-full">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-2">
                  <input
                    type="file"
                    accept="image/*"
                    ref={(el) => (fileInputRefs.current[projectIndex] = el)}
                    disabled={uploading && uploadingIndex === projectIndex}
                    onChange={(e) => {
                      if (e.target.files?.[0]) {
                        handleImageUpload(projectIndex, e.target.files[0]);
                        e.target.value = "";
                      }
                    }}
                    className="hidden"
                    id={`file-upload-${projectIndex}`}
                  />
                  <label
                    htmlFor={`file-upload-${projectIndex}`}
                    className={`px-4 py-2.5 bg-[rgb(var(--primary-color))] text-[#130d1f] font-bold rounded-xl hover:brightness-110 cursor-pointer flex items-center justify-center gap-2 text-sm ${
                      uploading && uploadingIndex === projectIndex
                        ? "opacity-50 pointer-events-none"
                        : ""
                    }`}
                  >
                    <FiUpload /> Upload Image
                  </label>

                  <input
                    type="text"
                    value={project.image || ""}
                    onChange={(e) => handleProjectChange(projectIndex, "image", e.target.value)}
                    placeholder="Or enter image path / URL"
                    className="flex-1 px-3.5 py-2.5 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white text-sm focus:border-[rgb(var(--primary-color))] focus:outline-none"
                  />
                </div>

                <p className="text-xs text-purple-200/60">
                  Upload JPG, PNG, WebP or GIF (max 5MB). Automatically saves to server on upload.
                </p>

                {uploading && uploadingIndex === projectIndex && (
                  <div className="mt-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-purple-200">Uploading...</span>
                      <span className="text-[rgb(var(--primary-color))]">{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-purple-950 rounded-full h-2">
                      <div
                        className="h-2 rounded-full bg-[rgb(var(--primary-color))] transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

                    {/* Project Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm mb-1.5 text-purple-200">Title</label>
              <input
                type="text"
                value={project.title || ""}
                onChange={(e) => handleProjectChange(projectIndex, "title", e.target.value)}
                placeholder="Project title"
                className="w-full px-3.5 py-2 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm mb-1.5 text-purple-200">GitHub URL</label>
              <input
                type="text"
                value={project.gitUrl || ""}
                onChange={(e) => handleProjectChange(projectIndex, "gitUrl", e.target.value)}
                placeholder="https://github.com/Shuaib2698/..."
                className="w-full px-3.5 py-2 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm mb-1.5 text-purple-200">
                Live Demo URL <span className="text-xs text-purple-300/60">(Optional)</span>
              </label>
              <input
                type="text"
                value={project.previewUrl || ""}
                onChange={(e) => handleProjectChange(projectIndex, "previewUrl", e.target.value)}
                placeholder="https://your-live-project.vercel.app"
                className="w-full px-3.5 py-2 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
              />
            </div>
          </div>


          <div className="mb-4">
            <label className="block text-sm mb-1.5 text-purple-200">Description</label>
            <textarea
              value={project.description || ""}
              onChange={(e) => handleProjectChange(projectIndex, "description", e.target.value)}
              rows="3"
              placeholder="Project description"
              className="w-full px-3.5 py-2 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-purple-200">Category Tags</label>
            <div className="flex flex-wrap gap-4">
              {["All", "Web", "AI"].map((tag) => (
                <label key={tag} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={(project.tag || []).includes(tag)}
                    onChange={(e) => handleTagChange(projectIndex, tag, e.target.checked)}
                    className="w-4 h-4 accent-amber-500"
                  />
                  <span className="text-white text-sm">{tag}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectsEditor;