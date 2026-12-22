"use client";
import { useState, useEffect, useRef } from "react";
import { FiUpload, FiImage, FiX, FiSave, FiPlus } from "react-icons/fi";
import { portfolioData as defaultData } from "@/app/data/portfolioData";

const HeroEditor = () => {
  const [heroData, setHeroData] = useState(defaultData.hero);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetch("/api/portfolio", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.hero) setHeroData(data.hero);
      })
      .catch((err) => console.error("Error loading hero data:", err));
  }, []);

  const saveChanges = async (nextData = heroData, silent = false) => {
    setSaving(true);
    try {
      const response = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section: "hero", data: nextData }),
      });

      if (response.ok) {
        if (!silent) alert("Hero section saved to server successfully!");
      } else {
        const err = await response.json();
        alert(err.error || "Failed to save. Please log in again.");
      }
    } catch (error) {
      console.error("Save error:", error);
      alert("Network error while saving hero section.");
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
        const updated = { ...heroData, heroImage: data.url };
        setHeroData(updated);
        await saveChanges(updated, true);
        alert("Hero image uploaded and saved!");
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
    setHeroData((prev) => ({ ...prev, [field]: value }));
  };

  const handleTitleChange = (index, value) => {
    const updatedTitles = [...(heroData.titles || [])];
    updatedTitles[index] = value;
    setHeroData((prev) => ({ ...prev, titles: updatedTitles }));
  };

  const handleSocialLinkChange = (platform, value) => {
    setHeroData((prev) => ({
      ...prev,
      socialLinks: {
        ...(prev.socialLinks || {}),
        [platform]: value,
      },
    }));
  };

  const addTitle = () => {
    setHeroData((prev) => ({
      ...prev,
      titles: ["", ...(prev.titles || [])],
    }));
  };

  const removeTitle = (index) => {
    const updatedTitles = [...(heroData.titles || [])];
    updatedTitles.splice(index, 1);
    setHeroData((prev) => ({ ...prev, titles: updatedTitles }));
  };

  return (
    <div className="section-box p-6 sm:p-8">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <h2 className="text-2xl font-bold text-[rgb(var(--primary-color))]">
          Edit Hero Section
        </h2>
        <button
          type="button"
          onClick={() => saveChanges(heroData)}
          disabled={saving}
          className="px-5 py-2.5 bg-[rgb(var(--primary-color))] text-[#130d1f] font-bold rounded-full hover:brightness-110 flex items-center gap-2 disabled:opacity-50"
        >
          <FiSave /> {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {/* Hero Image Upload Section */}
      <div className="mb-8 p-6 border border-purple-400/20 rounded-2xl bg-[#19112b]/70">
        <h3 className="text-lg font-semibold mb-4 text-white">Hero Image</h3>

        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="w-56 h-64 border-2 border-dashed border-purple-400/30 rounded-2xl overflow-hidden bg-[#130d1f] flex items-center justify-center relative">
            {heroData.heroImage ? (
              <>
                <img
                  src={heroData.heroImage}
                  alt="Hero preview"
                  className="w-full h-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => handleChange("heroImage", "")}
                  className="absolute top-2 right-2 bg-red-600 text-white p-1.5 rounded-full hover:bg-red-700"
                  title="Remove image"
                >
                  <FiX size={14} />
                </button>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center text-purple-300/50">
                <FiImage size={48} />
                <p className="text-xs mt-2">No hero image</p>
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
                id="hero-file-upload"
              />
              <label
                htmlFor="hero-file-upload"
                className={`px-4 py-2.5 bg-[rgb(var(--primary-color))] text-[#130d1f] font-bold rounded-xl hover:brightness-110 cursor-pointer flex items-center justify-center gap-2 ${
                  uploading ? "opacity-50 pointer-events-none" : ""
                }`}
              >
                <FiUpload /> {uploading ? "Uploading..." : "Upload New Image"}
              </label>

              <input
                type="text"
                value={heroData.heroImage || ""}
                onChange={(e) => handleChange("heroImage", e.target.value)}
                placeholder="Or enter image path / URL"
                className="flex-1 px-3.5 py-2.5 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white text-sm focus:border-[rgb(var(--primary-color))] focus:outline-none"
              />
            </div>

            <p className="text-xs text-purple-200/60">
              Upload PNG (transparent recommended), JPG, or WebP (max 5MB). Uploaded images save automatically to your server.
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

      {/* Basic Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
        <div>
          <label className="block text-sm mb-2 font-medium text-purple-200">Badge Text</label>
          <input
            type="text"
            value={heroData.badge || ""}
            onChange={(e) => handleChange("badge", e.target.value)}
            className="w-full px-3.5 py-2.5 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm mb-2 font-medium text-purple-200">Full Name</label>
          <input
            type="text"
            value={heroData.name || ""}
            onChange={(e) => handleChange("name", e.target.value)}
            className="w-full px-3.5 py-2.5 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm mb-2 font-medium text-purple-200">Resume File URL</label>
        <input
          type="text"
          value={heroData.resumeUrl || ""}
          onChange={(e) => handleChange("resumeUrl", e.target.value)}
          className="w-full px-3.5 py-2.5 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
        />
      </div>

      <div className="mb-6">
        <label className="block text-sm mb-2 font-medium text-purple-200">Description</label>
        <textarea
          value={heroData.description || ""}
          onChange={(e) => handleChange("description", e.target.value)}
          rows="4"
          className="w-full px-3.5 py-2.5 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
        />
      </div>

      {/* Animated Typing Titles */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-semibold text-white">Animated Role Titles</h3>
          <button
            type="button"
            onClick={addTitle}
            className="px-3.5 py-1.5 bg-[rgb(var(--primary-color))] text-[#130d1f] font-bold rounded-xl text-xs flex items-center gap-1"
          >
            <FiPlus /> Add Title
          </button>
        </div>

        {heroData.titles?.map((title, index) => (
          <div key={index} className="flex gap-2 mb-2.5">
            <input
              type="text"
              value={title}
              onChange={(e) => handleTitleChange(index, e.target.value)}
              className="flex-1 px-3.5 py-2 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => removeTitle(index)}
              className="px-3.5 py-2 bg-red-600/80 rounded-xl hover:bg-red-600 text-white"
              title="Remove title"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {/* Social Links */}
      <div>
        <h3 className="text-lg font-semibold mb-4 text-white">Social Links</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {["github", "linkedin", "instagram", "facebook"].map((platform) => (
            <div key={platform}>
              <label className="block text-sm mb-1.5 font-medium text-purple-200 capitalize">
                {platform}
              </label>
              <input
                type="text"
                value={heroData.socialLinks?.[platform] || ""}
                onChange={(e) => handleSocialLinkChange(platform, e.target.value)}
                className="w-full px-3.5 py-2 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroEditor;