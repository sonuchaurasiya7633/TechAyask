'use client';

import { useState } from 'react';
import { Plus, Trash2, ExternalLink, IndianRupee, Calendar } from 'lucide-react';
import { apiRequest } from '@/lib/api';

const PROJECT_STATUSES = ['Kickoff', 'Design', 'In Progress', 'QA Review', 'Delivered', 'Maintenance'];
const LEADS_LIST = ['Sonu Kumar', 'Suraj Kumar', 'Udit Ranjan', 'Saloni Jaiswal', 'Tripti Singh'];

export default function ProjectsTracker({ projects = [], stats = {}, onRefresh }) {
  const [form, setForm] = useState({
    title: '',
    clientName: '',
    clientPhone: '',
    service: 'Business Website',
    totalAmount: '',
    paidAmount: '',
    assignedLead: 'Udit Ranjan',
    deadline: '',
    liveUrl: '',
  });

  const createProject = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/api/admin/projects', { method: 'POST', body: form });
      setForm({
        title: '',
        clientName: '',
        clientPhone: '',
        service: 'Business Website',
        totalAmount: '',
        paidAmount: '',
        assignedLead: 'Udit Ranjan',
        deadline: '',
        liveUrl: '',
      });
      await onRefresh('Client project added!');
    } catch (err) {
      alert(err.message);
    }
  };

  const updateProject = async (id, patch) => {
    await apiRequest(`/api/admin/projects/${id}`, { method: 'PATCH', body: patch });
    await onRefresh('Project updated.');
  };

  const deleteProject = async (id) => {
    await apiRequest(`/api/admin/projects/${id}`, { method: 'DELETE' });
    await onRefresh('Project deleted.');
  };

  return (
    <div className="space-y-6">
      {/* Revenue Summary Strip */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#121316] p-4">
          <div className="text-xs text-zinc-400">Total Contracted</div>
          <div className="mt-1 text-2xl font-extrabold text-white">
            ₹{(stats.totalContracted || 0).toLocaleString('en-IN')}
          </div>
        </div>
        <div className="rounded-2xl border border-[#5CE614]/30 bg-[#121316] p-4">
          <div className="text-xs text-zinc-400">Collected Amount</div>
          <div className="mt-1 text-2xl font-extrabold text-[#65F31B]">
            ₹{(stats.totalCollected || 0).toLocaleString('en-IN')}
          </div>
        </div>
        <div className="rounded-2xl border border-amber-500/30 bg-[#121316] p-4">
          <div className="text-xs text-zinc-400">Pending Receivables</div>
          <div className="mt-1 text-2xl font-extrabold text-amber-400">
            ₹{(stats.pendingReceivables || 0).toLocaleString('en-IN')}
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Add Project Form */}
        <form
          onSubmit={createProject}
          className="lg:col-span-4 rounded-2xl border border-white/10 bg-[#121316] p-5 space-y-3 h-fit"
        >
          <h2 className="flex items-center gap-2 text-sm font-extrabold text-white">
            <Plus className="h-4 w-4 text-[#65F31B]" /> Add Active Client Project
          </h2>
          <input
            required
            placeholder="Project Title *"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              required
              placeholder="Client Name *"
              value={form.clientName}
              onChange={(e) => setForm({ ...form, clientName: e.target.value })}
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
            />
            <input
              placeholder="Client Phone"
              value={form.clientPhone}
              onChange={(e) => setForm({ ...form, clientPhone: e.target.value })}
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder="Total Value (₹)"
              value={form.totalAmount}
              onChange={(e) => setForm({ ...form, totalAmount: e.target.value })}
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
            />
            <input
              type="number"
              placeholder="Paid So Far (₹)"
              value={form.paidAmount}
              onChange={(e) => setForm({ ...form, paidAmount: e.target.value })}
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <select
              value={form.assignedLead}
              onChange={(e) => setForm({ ...form, assignedLead: e.target.value })}
              className="rounded-lg border border-white/15 bg-[#0A0A0A] px-3 py-2 text-xs text-white"
            >
              {LEADS_LIST.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
            <input
              type="date"
              value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
            />
          </div>
          <input
            placeholder="Staging / Live URL (optional)"
            value={form.liveUrl}
            onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
            className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
          />
          <button
            type="submit"
            className="w-full ta-lime-btn rounded-xl py-2.5 text-xs font-extrabold cursor-pointer"
          >
            Create Project
          </button>
        </form>

        {/* Active Projects List */}
        <div className="lg:col-span-8 space-y-4">
          {projects.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#121316] p-10 text-center text-sm text-zinc-400">
              No projects tracked yet. Add one on the left or convert any Lead from the CRM tab!
            </div>
          ) : (
            projects.map((p) => {
              const balance = Math.max(0, (Number(p.totalAmount) || 0) - (Number(p.paidAmount) || 0));
              return (
                <div
                  key={p._id}
                  className="rounded-2xl border border-white/10 bg-[#121316] p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-extrabold text-white">{p.title}</h3>
                        {p.liveUrl && (
                          <a
                            href={p.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[#65F31B] hover:underline"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                      <p className="text-xs text-zinc-400">
                        Client: {p.clientName} {p.clientPhone ? `· ${p.clientPhone}` : ''} · Lead:{' '}
                        {p.assignedLead}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={p.status}
                        onChange={(e) => updateProject(p._id, { status: e.target.value })}
                        className="rounded-lg border border-white/15 bg-[#0A0A0A] px-2.5 py-1.5 text-xs font-bold text-white"
                      >
                        {PROJECT_STATUSES.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => deleteProject(p._id)}
                        className="rounded-lg border border-red-500/30 p-1.5 text-red-400 hover:bg-red-500/15 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Progress Slider */}
                  <div className="flex items-center gap-3">
                    <span className="w-24 text-xs font-bold text-[#65F31B]">
                      Progress: {p.progress}%
                    </span>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      defaultValue={p.progress}
                      onMouseUp={(e) => updateProject(p._id, { progress: Number(e.target.value) })}
                      onTouchEnd={(e) => updateProject(p._id, { progress: Number(e.target.value) })}
                      className="flex-1 accent-[#5CE614]"
                    />
                  </div>

                  {/* Payment & Deadline Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 text-xs">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1 text-zinc-300">
                        <IndianRupee className="h-3.5 w-3.5 text-[#65F31B]" />
                        Total: <strong>₹{(p.totalAmount || 0).toLocaleString('en-IN')}</strong>
                      </span>
                      <span className="text-emerald-400">
                        Paid: <strong>₹{(p.paidAmount || 0).toLocaleString('en-IN')}</strong>
                      </span>
                      <span className="text-amber-400">
                        Due: <strong>₹{balance.toLocaleString('en-IN')}</strong>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {p.deadline && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
                          <Calendar className="h-3 w-3" /> Due {p.deadline}
                        </span>
                      )}
                      {balance > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            updateProject(p._id, { paidAmount: Number(p.totalAmount) || 0 })
                          }
                          className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-emerald-300 hover:bg-emerald-500/25 cursor-pointer"
                        >
                          Mark Fully Paid
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
