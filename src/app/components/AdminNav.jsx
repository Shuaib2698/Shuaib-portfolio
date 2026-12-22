const AdminNav = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: "hero", name: "Hero Section" },
    { id: "about", name: "About" },
    { id: "experience", name: "Experience" },
    { id: "projects", name: "Projects" },
    { id: "skills", name: "Skills" },
  ];

  return (
    <div className="flex flex-wrap gap-2.5 border-b border-purple-400/20 pb-4">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
            activeTab === tab.id
              ? "bg-[rgb(var(--primary-color))] text-[#130d1f] shadow-[0_4px_16px_rgba(245,158,11,0.3)]"
              : "bg-[#19112b] text-purple-200 border border-purple-400/20 hover:border-[rgb(var(--primary-color))]"
          }`}
        >
          {tab.name}
        </button>
      ))}
    </div>
  );
};

export default AdminNav;