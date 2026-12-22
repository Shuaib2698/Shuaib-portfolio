"use client";
import { useState, useEffect } from "react";
import { FiPlus, FiTrash2, FiEdit2, FiX, FiSave } from "react-icons/fi";
import { portfolioData as defaultData } from "@/app/data/portfolioData";

const SkillsEditor = () => {
  const [skillsData, setSkillsData] = useState(defaultData.skills);
  const [skillInputs, setSkillInputs] = useState({});
  const [newCategoryInput, setNewCategoryInput] = useState("");
  const [editingSkill, setEditingSkill] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/portfolio", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.skills) setSkillsData(data.skills);
      })
      .catch((err) => console.error("Error loading skills:", err));
  }, []);

  const handleAddCategory = () => {
    const trimmed = newCategoryInput.trim();
    if (!trimmed) return;

    setSkillsData((prev) => ({
      ...prev,
      technicalSkills: {
        [trimmed]: [],
        ...(prev.technicalSkills || {}),
      },
    }));
    setNewCategoryInput("");
  };

  const handleAddSkill = (category) => {
    const value = (skillInputs[category] || "").trim();
    if (!value) return;

    setSkillsData((prev) => ({
      ...prev,
      technicalSkills: {
        ...prev.technicalSkills,
        [category]: [value, ...(prev.technicalSkills[category] || [])],
      },
    }));
    setSkillInputs((prev) => ({ ...prev, [category]: "" }));
  };

  const handleEditSkill = (category, skillIndex, newValue) => {
    const updatedSkills = [...skillsData.technicalSkills[category]];
    updatedSkills[skillIndex] = newValue;

    setSkillsData((prev) => ({
      ...prev,
      technicalSkills: {
        ...prev.technicalSkills,
        [category]: updatedSkills,
      },
    }));
  };

  const handleRemoveSkill = (category, index) => {
    const updatedSkills = [...skillsData.technicalSkills[category]];
    updatedSkills.splice(index, 1);

    setSkillsData((prev) => ({
      ...prev,
      technicalSkills: {
        ...prev.technicalSkills,
        [category]: updatedSkills,
      },
    }));
  };

  const handleEditCategoryName = (oldCategory, newName) => {
    const trimmed = newName.trim();
    if (!trimmed || trimmed === oldCategory) {
      setEditingCategory(null);
      return;
    }

    const updatedTechnicalSkills = {};
    Object.entries(skillsData.technicalSkills).forEach(([key, val]) => {
      updatedTechnicalSkills[key === oldCategory ? trimmed : key] = val;
    });

    setSkillsData((prev) => ({
      ...prev,
      technicalSkills: updatedTechnicalSkills,
    }));
    setEditingCategory(null);
  };

  const handleRemoveCategory = (category) => {
    if (window.confirm(`Remove the "${category}" category?`)) {
      const updatedTechnicalSkills = { ...skillsData.technicalSkills };
      delete updatedTechnicalSkills[category];

      setSkillsData((prev) => ({
        ...prev,
        technicalSkills: updatedTechnicalSkills,
      }));
    }
  };

  const handleAddProfessionalSkill = () => {
    setSkillsData((prev) => ({
      ...prev,
      professionalSkills: [{ name: "", level: 75 }, ...(prev.professionalSkills || [])],
    }));
  };

  const handleProfessionalSkillChange = (index, field, value) => {
    const updated = [...skillsData.professionalSkills];
    updated[index] = {
      ...updated[index],
      [field]: field === "level" ? Math.min(100, Math.max(0, Number(value) || 0)) : value,
    };
    setSkillsData((prev) => ({ ...prev, professionalSkills: updated }));
  };

  const handleRemoveProfessionalSkill = (index) => {
    const updated = [...skillsData.professionalSkills];
    updated.splice(index, 1);
    setSkillsData((prev) => ({ ...prev, professionalSkills: updated }));
  };

  const handleAddSoftSkill = () => {
    setSkillsData((prev) => ({
      ...prev,
      softSkills: [{ name: "", level: 80 }, ...(prev.softSkills || [])],
    }));
  };

  const handleSoftSkillChange = (index, field, value) => {
    const updated = [...skillsData.softSkills];
    updated[index] = {
      ...updated[index],
      [field]: field === "level" ? Math.min(100, Math.max(0, Number(value) || 0)) : value,
    };
    setSkillsData((prev) => ({ ...prev, softSkills: updated }));
  };

  const handleRemoveSoftSkill = (index) => {
    const updated = [...skillsData.softSkills];
    updated.splice(index, 1);
    setSkillsData((prev) => ({ ...prev, softSkills: updated }));
  };

  const saveChanges = async () => {
    setSaving(true);
    try {
      const response = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section: "skills", data: skillsData }),
      });

      if (response.ok) {
        alert("Skills saved to server successfully!");
      } else {
        const err = await response.json();
        alert(err.error || "Failed to save. Please log in again.");
      }
    } catch (error) {
      console.error("Save error:", error);
      alert("Network error while saving skills.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="section-box p-6 sm:p-8">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <h2 className="text-2xl font-bold text-[rgb(var(--primary-color))]">
          Edit Skills
        </h2>
        <button
          type="button"
          onClick={saveChanges}
          disabled={saving}
          className="px-5 py-2.5 bg-[rgb(var(--primary-color))] text-[#130d1f] font-bold rounded-full hover:brightness-110 flex items-center gap-2 disabled:opacity-50"
        >
          <FiSave /> {saving ? "Saving..." : "Save All Changes"}
        </button>
      </div>

      {/* Add New Category */}
      <div className="mb-8 p-5 border border-purple-400/20 rounded-2xl bg-[#19112b]/70">
        <h3 className="text-base font-semibold mb-3 text-white">Add New Skill Category</h3>
        <div className="flex gap-2">
          <input
            type="text"
            value={newCategoryInput}
            onChange={(e) => setNewCategoryInput(e.target.value)}
            placeholder="e.g., Analytics, Cloud Tools..."
            className="flex-1 px-3.5 py-2 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white focus:border-[rgb(var(--primary-color))] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleAddCategory}
            className="px-4 py-2 bg-[rgb(var(--primary-color))] text-[#130d1f] font-bold rounded-xl hover:brightness-110 flex items-center gap-1.5 text-sm"
          >
            <FiPlus /> Add Category
          </button>
        </div>
      </div>

      {/* Technical & Analytics Categories */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4 text-white">Skill Categories</h3>

        {Object.entries(skillsData.technicalSkills || {}).map(([category, skills]) => (
          <div
            key={category}
            className="mb-6 p-5 border border-purple-400/20 rounded-2xl bg-[#19112b]/70"
          >
            <div className="flex justify-between items-center mb-4">
              {editingCategory === category ? (
                <input
                  type="text"
                  defaultValue={category}
                  onBlur={(e) => handleEditCategoryName(category, e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleEditCategoryName(category, e.target.value);
                    if (e.key === "Escape") setEditingCategory(null);
                  }}
                  className="px-3 py-1 bg-[#130d1f] border border-[rgb(var(--primary-color))] rounded-lg text-white text-lg font-semibold"
                  autoFocus
                />
              ) : (
                <div className="flex items-center gap-2">
                  <h4 className="text-lg font-semibold text-white">{category}</h4>
                  <button
                    type="button"
                    onClick={() => setEditingCategory(category)}
                    className="text-purple-300 hover:text-white"
                  >
                    <FiEdit2 size={14} />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => handleRemoveCategory(category)}
                className="px-3 py-1.5 bg-red-600/80 rounded-xl text-xs font-semibold hover:bg-red-600 text-white flex items-center gap-1"
              >
                <FiTrash2 size={13} /> Remove Category
              </button>
            </div>

            <div className="space-y-2 mb-4">
              {skills.map((skill, index) => (
                <div key={index} className="flex items-center gap-2">
                  {editingSkill === `${category}-${index}` ? (
                    <input
                      type="text"
                      defaultValue={skill}
                      onBlur={(e) => {
                        handleEditSkill(category, index, e.target.value);
                        setEditingSkill(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleEditSkill(category, index, e.target.value);
                          setEditingSkill(null);
                        }
                        if (e.key === "Escape") setEditingSkill(null);
                      }}
                      className="flex-1 px-3 py-1.5 bg-[#130d1f] border border-[rgb(var(--primary-color))] rounded-xl text-white"
                      autoFocus
                    />
                  ) : (
                    <>
                      <span className="flex-1 px-3.5 py-2 bg-[#130d1f]/90 border border-purple-400/15 rounded-xl text-purple-100 text-sm">
                        {skill}
                      </span>
                      <button
                        type="button"
                        onClick={() => setEditingSkill(`${category}-${index}`)}
                        className="p-2 text-purple-300 hover:text-white"
                        title="Edit skill"
                      >
                        <FiEdit2 size={15} />
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(category, index)}
                    className="p-1.5 text-red-400 hover:text-red-300"
                    title="Remove skill"
                  >
                    <FiX size={18} />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={skillInputs[category] || ""}
                onChange={(e) =>
                  setSkillInputs((prev) => ({ ...prev, [category]: e.target.value }))
                }
                placeholder={`Add new skill to ${category}`}
                className="flex-1 px-3.5 py-2 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white text-sm focus:border-[rgb(var(--primary-color))] focus:outline-none"
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAddSkill(category);
                }}
              />
              <button
                type="button"
                onClick={() => handleAddSkill(category)}
                disabled={!(skillInputs[category] || "").trim()}
                className="px-4 py-2 bg-purple-900/70 border border-purple-400/30 rounded-xl text-white text-sm hover:border-[rgb(var(--primary-color))] disabled:opacity-40 flex items-center gap-1"
              >
                <FiPlus /> Add
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Professional Skills */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-white">Core Strengths (%)</h3>
          <button
            type="button"
            onClick={handleAddProfessionalSkill}
            className="px-3.5 py-1.5 bg-[rgb(var(--primary-color))] text-[#130d1f] font-bold rounded-xl text-xs flex items-center gap-1"
          >
            <FiPlus /> Add Skill
          </button>
        </div>

        {skillsData.professionalSkills?.map((skill, index) => (
          <div
            key={index}
            className="mb-3 p-4 border border-purple-400/20 rounded-2xl bg-[#19112b]/70 flex flex-col sm:flex-row gap-3 items-end"
          >
            <div className="flex-1 w-full">
              <label className="block text-xs mb-1 text-purple-200">Skill Name</label>
              <input
                type="text"
                value={skill.name}
                onChange={(e) => handleProfessionalSkillChange(index, "name", e.target.value)}
                className="w-full px-3.5 py-2 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white text-sm"
              />
            </div>

            <div className="w-full sm:w-28">
              <label className="block text-xs mb-1 text-purple-200">Level (0-100)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={skill.level}
                onChange={(e) => handleProfessionalSkillChange(index, "level", e.target.value)}
                className="w-full px-3.5 py-2 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white text-sm"
              />
            </div>

            <button
              type="button"
              onClick={() => handleRemoveProfessionalSkill(index)}
              className="px-3 py-2 bg-red-600/80 rounded-xl text-white hover:bg-red-600"
            >
              <FiTrash2 size={15} />
            </button>
          </div>
        ))}
      </div>

      {/* Soft Skills */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-white">Professional Attributes (%)</h3>
          <button
            type="button"
            onClick={handleAddSoftSkill}
            className="px-3.5 py-1.5 bg-[rgb(var(--primary-color))] text-[#130d1f] font-bold rounded-xl text-xs flex items-center gap-1"
          >
            <FiPlus /> Add Attribute
          </button>
        </div>

        {skillsData.softSkills?.map((skill, index) => (
          <div
            key={index}
            className="mb-3 p-4 border border-purple-400/20 rounded-2xl bg-[#19112b]/70 flex flex-col sm:flex-row gap-3 items-end"
          >
            <div className="flex-1 w-full">
              <label className="block text-xs mb-1 text-purple-200">Attribute Name</label>
              <input
                type="text"
                value={skill.name}
                onChange={(e) => handleSoftSkillChange(index, "name", e.target.value)}
                className="w-full px-3.5 py-2 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white text-sm"
              />
            </div>

            <div className="w-full sm:w-28">
              <label className="block text-xs mb-1 text-purple-200">Level (0-100)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={skill.level}
                onChange={(e) => handleSoftSkillChange(index, "level", e.target.value)}
                className="w-full px-3.5 py-2 bg-[#130d1f] border border-purple-400/20 rounded-xl text-white text-sm"
              />
            </div>

            <button
              type="button"
              onClick={() => handleRemoveSoftSkill(index)}
              className="px-3 py-2 bg-red-600/80 rounded-xl text-white hover:bg-red-600"
            >
              <FiTrash2 size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsEditor;