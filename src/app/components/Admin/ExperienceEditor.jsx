"use client";
import { useState, useEffect } from "react";
import { FiSave, FiPlus, FiTrash2 } from "react-icons/fi";
import { portfolioData as defaultData } from "@/app/data/portfolioData";

const ExperienceEditor = () => {
  const [experiences, setExperiences] = useState(defaultData.experiences);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/portfolio", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.experiences) setExperiences(data.experiences);
      })
      .catch((err) => console.error("Error loading experiences:", err));
  }, []);

  const handleAddExperience = () => {
    setExperiences((prev) => [
      {
        date: "",
        role: "",
        company: "",
        details: [""],
      },
      ...prev,
    ]);
  };

  const handleExperienceChange = (index, field, value) => {
    const updated = [...experiences];
    updated[index] = { ...updated[index], [field]: value };
    setExperiences(updated);
  };

  const handleDetailChange = (expIndex, detailIndex, value) => {
    const updated = [...experiences];
    const details = [...updated[expIndex].details];
    details[detailIndex] = value;
    updated[expIndex] = { ...updated[expIndex], details };
    setExperiences(updated);
  };

  const addDetail = (expIndex) => {
    const updated = [...experiences];
    updated[expIndex] = {
      ...updated[expIndex],
      details: ["", ...updated[expIndex].details],
    };
    setExperiences(updated);
  };

  const removeDetail = (expIndex, detailIndex) => {
    const updated = [...experiences];
    const details = [...updated[expIndex].details];
    details.splice(detailIndex, 1);
    updated[expIndex] = { ...updated[expIndex], details };
    setExperiences(updated);
  };

  const removeExperience = (index) => {
    if (window.confirm("Remove this experience entry?")) {
      const updated = [...experiences];
      updated.splice(index, 1);
      setExperiences(updated);
    }
  };

  const saveChanges = async () => {
    setSaving(true);
    try {
      const response = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section: "experiences", data: experiences }),
      });

      if (response.ok) {
        alert("Experiences saved to server successfully!");
      } else {
        const err = await response.json();
        alert(err.error || "Failed to save. Please log in again.");
      }
    } catch (error) {
      console.error("Save error:", error);
      alert("Network error while saving experiences.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="section-box p-6 sm:p-8">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <h2 className="text-2xl font-bold text-[rgb(var(--primary-color))]">
          Edit Experiences
        </h2>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleAddExperience}
            className="px-4 py-2 bg-purple-900/60 border border-purple-400/30 text-purple-100 rounded-full hover:border-[rgb(var(--primary-color))] flex items-center gap-2 text-sm font-semibold"
          >
            <FiPlus /> Add Experience
          </button>
          <button
            type="button"
            onClick={saveChanges}
            disabled={saving}
            className="px-5 py-2 bg-[rgb(var(--primary-color))] text-[#130d1f] font-bold rounded-full hover:brightness-110 flex items-center gap-2 text-sm disabled:opacity-50"
          >
            <FiSave /> {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>

      {experiences.map((exp, expIndex) => (
        <div
          key={expIndex}
          className="mb-6 p-6 border border-purple-400/20 rounded-2xl bg-[#19112b]/70"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-white">Experience #{expIndex + 1}</h3>
            <button
              type="button"
              onClick={() => removeExperience(expIndex)}
              className="px-3 py-1.5 bg-red-600/80 rounded-xl text-xs font-semibold hover:bg-red-600 text-white flex items-center gap-1"
            >
              <FiTrash2 /> Remove
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm mb-1.5 text-purple-200">Date</label>
              <input
                type="text"
                value={exp.date}
                onChange={(e) => handleExperienceChange(expIndex, "date", e.target.value)}
                className="w-full px-3.5 py-2 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm mb-1.5 text-purple-200">Role</label>
              <input
                type="text"
                value={exp.role}
                onChange={(e) => handleExperienceChange(expIndex, "role", e.target.value)}
                className="w-full px-3.5 py-2 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm mb-1.5 text-purple-200">Company</label>
            <input
              type="text"
              value={exp.company}
              onChange={(e) => handleExperienceChange(expIndex, "company", e.target.value)}
              className="w-full px-3.5 py-2 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-purple-200">Bullet Points</label>
            {exp.details.map((detail, detailIndex) => (
              <div key={detailIndex} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={detail}
                  onChange={(e) => handleDetailChange(expIndex, detailIndex, e.target.value)}
                  className="flex-1 px-3.5 py-2 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => removeDetail(expIndex, detailIndex)}
                  className="px-3.5 py-2 bg-red-600/80 rounded-xl hover:bg-red-600 text-white"
                >
                  ×
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addDetail(expIndex)}
              className="mt-2 px-3.5 py-1.5 bg-purple-900/60 border border-purple-400/25 rounded-xl text-xs text-purple-100 hover:border-[rgb(var(--primary-color))]"
            >
              + Add Bullet Point
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExperienceEditor;