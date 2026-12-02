"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Eye, EyeOff } from "lucide-react";
import { adminFetch } from "@/lib/admin-client";
import {
  AdminPageHeader,
  AdminStatusBanner,
  inputCls,
  labelCls,
  primaryBtnCls,
} from "@/components/admin/AdminUiPrimitives";

interface SkillDTO {
  id: string;
  name: string;
  iconName: string;
  categoryId: string;
  sortOrder: number;
  isPublished: boolean;
}

interface SkillCategoryDTO {
  id: string;
  name: string;
  slug: string;
  iconName: string;
  description: string;
  sortOrder: number;
  isPublished: boolean;
  skills: SkillDTO[];
}

export default function AdminSkillsPage() {
  const [categories, setCategories] = useState<SkillCategoryDTO[]>([]);
  const [newCat, setNewCat] = useState({ name: "", description: "", iconName: "Code2" });
  const [newSkill, setNewSkill] = useState({ name: "", categoryId: "", sortOrder: 1 });
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  async function load() {
    const res = await adminFetch<{ data: SkillCategoryDTO[] }>(
      "/api/admin/cms/skill-categories"
    );
    setCategories(res.data);
    if (!newSkill.categoryId && res.data[0]) {
      setNewSkill((prev) => ({ ...prev, categoryId: res.data[0].id }));
    }
  }

  useEffect(() => {
    load().catch((err) => setStatus({ type: "error", text: err.message }));
  }, []);

  async function handleAddCategory(e: React.FormEvent) {
    e.preventDefault();
    if (!newCat.name.trim()) return;
    await adminFetch("/api/admin/cms/skill-categories", {
      method: "POST",
      body: JSON.stringify({ ...newCat, sortOrder: categories.length + 1 }),
    });
    setNewCat({ name: "", description: "", iconName: "Code2" });
    setStatus({ type: "success", text: "Skill category added." });
    await load();
  }

  async function handleAddSkill(e: React.FormEvent) {
    e.preventDefault();
    if (!newSkill.name.trim() || !newSkill.categoryId) return;
    await adminFetch("/api/admin/cms/skills", {
      method: "POST",
      body: JSON.stringify(newSkill),
    });
    setNewSkill({ ...newSkill, name: "" });
    setStatus({ type: "success", text: "Skill added." });
    await load();
  }

  async function toggleSkillPublish(skill: SkillDTO) {
    await adminFetch(`/api/admin/cms/skills/${skill.id}`, {
      method: "PATCH",
      body: JSON.stringify({
        name: skill.name,
        categoryId: skill.categoryId,
        sortOrder: skill.sortOrder,
        iconName: skill.iconName,
        isPublished: !skill.isPublished,
      }),
    });
    await load();
  }

  async function deleteSkill(id: string) {
    await adminFetch(`/api/admin/cms/skills/${id}`, { method: "DELETE" });
    setStatus({ type: "success", text: "Skill removed." });
    await load();
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Skills & Categories"
        description="Manage skill categories and individual skills without invented percentage ratings."
      />
      <AdminStatusBanner status={status} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form
          onSubmit={handleAddSkill}
          className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4"
        >
          <h2 className="font-display text-lg font-bold text-[#0B1F3A]">Add Skill</h2>
          <div>
            <label className={labelCls}>Skill Name</label>
            <input
              type="text"
              required
              value={newSkill.name}
              onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
              placeholder="e.g. TypeScript"
              className={inputCls}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Category</label>
              <select
                value={newSkill.categoryId}
                onChange={(e) => setNewSkill({ ...newSkill, categoryId: e.target.value })}
                className={inputCls}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls}>Order</label>
              <input
                type="number"
                value={newSkill.sortOrder}
                onChange={(e) =>
                  setNewSkill({ ...newSkill, sortOrder: Number(e.target.value) || 0 })
                }
                className={inputCls}
              />
            </div>
          </div>
          <button type="submit" className={primaryBtnCls}>
            <Plus className="w-4 h-4" />
            <span>Add Skill</span>
          </button>
        </form>

        <form
          onSubmit={handleAddCategory}
          className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4"
        >
          <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
            Add Skill Category
          </h2>
          <div>
            <label className={labelCls}>Category Name</label>
            <input
              type="text"
              required
              value={newCat.name}
              onChange={(e) => setNewCat({ ...newCat, name: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Description</label>
            <input
              type="text"
              value={newCat.description}
              onChange={(e) => setNewCat({ ...newCat, description: e.target.value })}
              className={inputCls}
            />
          </div>
          <button type="submit" className={primaryBtnCls}>
            <Plus className="w-4 h-4" />
            <span>Add Category</span>
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4"
          >
            <div>
              <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                {cat.name}
              </h3>
              {cat.description && (
                <p className="text-xs text-[#64748B]">{cat.description}</p>
              )}
            </div>
            <div className="space-y-2">
              {cat.skills.map((sk) => (
                <div
                  key={sk.id}
                  className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm"
                >
                  <span
                    className={
                      sk.isPublished
                        ? "font-medium text-[#0B1F3A]"
                        : "text-[#64748B] line-through"
                    }
                  >
                    {sk.name}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleSkillPublish(sk)}
                      className="p-1.5 rounded-lg hover:bg-white"
                      title="Toggle visibility"
                    >
                      {sk.isPublished ? (
                        <EyeOff className="w-3.5 h-3.5 text-[#64748B]" />
                      ) : (
                        <Eye className="w-3.5 h-3.5 text-[#2563EB]" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteSkill(sk.id)}
                      className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"
                      title="Delete skill"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
