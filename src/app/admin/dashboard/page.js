"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AdminNav from "../../components/AdminNav";
import ExperienceEditor from "../../components/Admin/ExperienceEditor";
import ProjectsEditor from "../../components/Admin/ProjectsEditor";
import SkillsEditor from "../../components/Admin/SkillsEditor";
import AboutEditor from "../../components/Admin/AboutEditor";
import HeroEditor from "../../components/Admin/HeroEditor";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("hero");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem("adminAuth");
    if (auth !== "true") {
      router.push("/admin");
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    localStorage.removeItem("adminAuth");
    router.push("/admin");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center text-purple-100">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <h1 className="text-3xl font-extrabold text-[rgb(var(--primary-color))]">
            Admin Dashboard
          </h1>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="px-4 py-2 rounded-full border border-purple-400/30 text-sm text-purple-100 hover:border-[rgb(var(--primary-color))]"
            >
              View Live Portfolio
            </Link>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 rounded-full text-sm font-semibold hover:bg-red-700 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        <AdminNav activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="mt-8">
          {activeTab === "hero" && <HeroEditor />}
          {activeTab === "about" && <AboutEditor />}
          {activeTab === "experience" && <ExperienceEditor />}
          {activeTab === "projects" && <ProjectsEditor />}
          {activeTab === "skills" && <SkillsEditor />}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;