"use client";
import { useState, useEffect, useRef } from "react";
import { FiTrash2, FiUpload, FiImage, FiX, FiSave, FiPlus } from "react-icons/fi";
import { portfolioData as defaultData } from "@/app/data/portfolioData";

const AboutEditor = () => {
  const [aboutData, setAboutData] = useState(defaultData.about);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetch("/api/portfolio", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.about) {
          const normalizedCerts = (data.about.certifications || []).map((c) =>
            typeof c === "string" ? c : c.name || ""
          );
          setAboutData({
            ...data.about,
            certifications: normalizedCerts,
          });
        }
      })
      .catch((err) => console.error("Error loading about data:", err));
  }, []);

  const saveChanges = async (nextData = aboutData, silent = false) => {
    setSaving(true);
    try {
      const response = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section: "about", data: nextData }),
      });

      if (response.ok) {
        if (!silent) alert("About section saved to server successfully!");
      } else {
        const err = await response.json();
        alert(err.error || "Failed to save. Please log in again.");
      }
    } catch (error) {
      console.error("Save error:", error);
      alert("Network error while saving about section.");
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (file) => {
    if (!file) return;

    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      alert("Please upload a valid image file (JPEG, PNG, WebP)");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5MB");
      return;
    }

    setUploading(true);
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
        const updated = { ...aboutData, aboutImage: data.url };
        setAboutData(updated);
        await saveChanges(updated, true);
        alert("About image uploaded and saved!");
      } else {
        throw new Error(data.error || "Upload failed");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert(error.message || "Failed to upload image.");
    } finally {
      setTimeout(() => {
        setUploading(false);
        setUploadProgress(0);
      }, 400);
    }
  };

  const handleChange = (field, value) => {
    setAboutData((prev) => ({ ...prev, [field]: value }));
  };

  const handleEducationChange = (index, value) => {
    const updated = [...(aboutData.education || [])];
    updated[index] = value;
    setAboutData((prev) => ({ ...prev, education: updated }));
  };

  const addEducation = () => {
    setAboutData((prev) => ({
      ...prev,
      education: ["", ...(prev.education || [])],
    }));
  };

  const removeEducation = (index) => {
    const updated = [...(aboutData.education || [])];
    updated.splice(index, 1);
    setAboutData((prev) => ({ ...prev, education: updated }));
  };

  const handleCertificationChange = (index, value) => {
    const updated = [...(aboutData.certifications || [])];
    updated[index] = value;
    setAboutData((prev) => ({ ...prev, certifications: updated }));
  };

  const addCertification = () => {
    setAboutData((prev) => ({
      ...prev,
      certifications: ["", ...(prev.certifications || [])],
    }));
  };

  const removeCertification = (index) => {
    const updated = [...(aboutData.certifications || [])];
    updated.splice(index, 1);
    setAboutData((prev) => ({ ...prev, certifications: updated }));
  };

  return (
    <div className="section-box p-6 sm:p-8">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <h2 className="text-2xl font-bold text-[rgb(var(--primary-color))]">
          Edit About Section
        </h2>
        <button
          type="button"
          onClick={() => saveChanges(aboutData)}
          disabled={saving}
          className="px-5 py-2.5 bg-[rgb(var(--primary-color))] text-[#130d1f] font-bold rounded-full hover:brightness-110 flex items-center gap-2 disabled:opacity-50"
        >
          <FiSave /> {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {/* About Image Upload */}
      <div className="mb-8 p-6 border border-purple-400/20 rounded-2xl bg-[#19112b]/70">
        <h3 className="text-lg font-semibold mb-4 text-white">About Portrait Image</h3>

        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="w-52 h-64 border-2 border-dashed border-purple-400/30 rounded-2xl overflow-hidden bg-[#130d1f] flex items-center justify-center relative">
            {aboutData.aboutImage ? (
              <>
                <img
                  src={aboutData.aboutImage}
                  alt="About preview"
                  className="w-full h-full object-cover object-top"
                />
                <button
                  type="button"
                  onClick={() => handleChange("aboutImage", "")}
                  className="absolute top-2 right-2 bg-red-600 text-white p-1.5 rounded-full hover:bg-red-700"
                  title="Remove image"
                >
                  <FiX size={14} />
                </button>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center text-purple-300/50">
                <FiImage size={48} />
                <p className="text-xs mt-2">No about image</p>
              </div>
            )}
          </div>

          <div className="flex-1 w-full">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-3">
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                disabled={uploading}
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    handleImageUpload(e.target.files[0]);
                    e.target.value = "";
                  }
                }}
                className="hidden"
                id="about-file-upload"
              />
              <label
                htmlFor="about-file-upload"
                className={`px-4 py-2.5 bg-[rgb(var(--primary-color))] text-[#130d1f] font-bold rounded-xl hover:brightness-110 cursor-pointer flex items-center justify-center gap-2 ${
                  uploading ? "opacity-50 pointer-events-none" : ""
                }`}
              >
                <FiUpload /> {uploading ? "Uploading..." : "Upload About Image"}
              </label>

              <input
                type="text"
                value={aboutData.aboutImage || ""}
                onChange={(e) => handleChange("aboutImage", e.target.value)}
                placeholder="Or enter image path / URL"
                className="flex-1 px-3.5 py-2.5 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white text-sm focus:border-[rgb(var(--primary-color))] focus:outline-none"
              />
            </div>

            <p className="text-xs text-purple-200/60">
              Upload JPG, PNG, or WebP (max 5MB). Uploaded images save automatically to your server.
            </p>

            {uploading && (
              <div className="mt-4">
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

      {/* Bio Description */}
      <div className="mb-6">
        <label className="block text-sm mb-2 font-medium text-purple-200">About Bio</label>
        <textarea
          value={aboutData.description || ""}
          onChange={(e) => handleChange("description", e.target.value)}
          rows="5"
          className="w-full px-3.5 py-2.5 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
        />
      </div>

      {/* Education */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-semibold text-white">Education</h3>
          <button
            type="button"
            onClick={addEducation}
            className="px-3.5 py-1.5 bg-[rgb(var(--primary-color))] text-[#130d1f] font-bold rounded-xl text-xs flex items-center gap-1"
          >
            <FiPlus /> Add Education
          </button>
        </div>

        {aboutData.education?.map((edu, index) => (
          <div key={index} className="flex gap-2 mb-2.5">
            <input
              type="text"
              value={edu}
              onChange={(e) => handleEducationChange(index, e.target.value)}
              placeholder="e.g., RNS Institute of Technology — B.E. in CSE (May 2024) | CGPA: 7.20"
              className="flex-1 px-3.5 py-2 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => removeEducation(index)}
              className="px-3.5 py-2 bg-red-600/80 rounded-xl hover:bg-red-600 text-white"
              title="Remove"
            >
              <FiTrash2 size={15} />
            </button>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-semibold text-white">Certifications</h3>
          <button
            type="button"
            onClick={addCertification}
            className="px-3.5 py-1.5 bg-[rgb(var(--primary-color))] text-[#130d1f] font-bold rounded-xl text-xs flex items-center gap-1"
          >
            <FiPlus /> Add Certification
          </button>
        </div>

        {aboutData.certifications?.map((cert, index) => (
          <div key={index} className="flex gap-2 mb-2.5">
            <input
              type="text"
              value={cert}
              onChange={(e) => handleCertificationChange(index, e.target.value)}
              placeholder="e.g., Full Stack Web Development from Infosys Springboard"
              className="flex-1 px-3.5 py-2 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => removeCertification(index)}
              className="px-3.5 py-2 bg-red-600/80 rounded-xl hover:bg-red-600 text-white"
              title="Remove"
            >
              <FiTrash2 size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutEditor;