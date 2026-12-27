'use client';

import { useState, useMemo } from 'react';
import {
  Search,
  LayoutGrid,
  List,
  Download,
  Plus,
  Phone,
  Mail,
  MessageCircle,
  Trash2,
  X,
  Calendar,
  IndianRupee,
  FolderPlus,
  Send,
} from 'lucide-react';
import { apiRequest } from '@/lib/api';

const STAGES = ['New', 'Discovery', 'Proposal Sent', 'Negotiation', 'Won', 'Lost', 'Archived'];
const KANBAN_STAGES = ['New', 'Discovery', 'Proposal Sent', 'Negotiation', 'Won'];
const PRIORITIES = ['Hot', 'Warm', 'Normal'];
const OWNERS = ['Sonu Kumar', 'Suraj Kumar', 'Udit Ranjan', 'Saloni Jaiswal', 'Tripti Singh'];

const PRIORITY_BADGE = {
  Hot: 'bg-red-500/20 text-red-300 border-red-500/30',
  Warm: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  Normal: 'bg-zinc-500/20 text-zinc-300 border-zinc-500/30',
};

function cleanWhatsAppUrl(phone, name, service) {
  const digits = String(phone || '').replace(/[^0-9]/g, '');
  if (!digits) return null;
  const full = digits.length === 10 ? `91${digits}` : digits;
  const text = encodeURIComponent(
    `Hi ${name || ''}, thank you for contacting techAyask regarding ${service || 'your project'}. Let's discuss your requirements!`
  );
  return `https://wa.me/${full}?text=${text}`;
}

export default function LeadsCrm({ leads = [], onRefresh, onNotify }) {
  const [view, setView] = useState('list');
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');

  const [activeLead, setActiveLead] = useState(null);
  const [activityText, setActivityText] = useState('');
  const [savingDrawer, setSavingDrawer] = useState(false);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newLead, setNewLead] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    service: 'Business Website',
    budget: '₹25,000 – ₹50,000',
    brief: '',
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((l) => {
      if (stageFilter !== 'All' && l.status !== stageFilter) return false;
      if (priorityFilter !== 'All' && (l.priority || 'Warm') !== priorityFilter) return false;
      if (!q) return true;
      return [l.name, l.phone, l.email, l.company, l.service, l.brief, l.assignedTo]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q));
    });
  }, [leads, search, stageFilter, priorityFilter]);

  const exportCsv = () => {
    const headers = [
      'Name',
      'Phone',
      'Email',
      'Company',
      'Service',
      'Status',
      'Priority',
      'DealValueINR',
      'AssignedTo',
      'FollowUp',
      'Brief',
      'CreatedAt',
    ];
    const rows = filtered.map((l) => [
      l.name,
      l.phone,
      l.email,
      l.company,
      l.service,
      l.status,
      l.priority || 'Warm',
      l.dealValue || 0,
      l.assignedTo || '',
      l.followUpDate || '',
      String(l.brief || '').replace(/\n/g, ' '),
      new Date(l.createdAt).toLocaleDateString('en-IN'),
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `techayask-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Leads exported to CSV!');
  };

  const quickUpdate = async (id, patch, msg) => {
    const res = await apiRequest(`/api/admin/leads/${id}`, { method: 'PATCH', body: patch });
    if (activeLead?._id === id) setActiveLead(res.lead);
    await onRefresh(msg);
  };

  const deleteLead = async (id) => {
    await apiRequest(`/api/admin/leads/${id}`, { method: 'DELETE' });
    if (activeLead?._id === id) setActiveLead(null);
    await onRefresh('Lead deleted.');
  };

  const handleDrawerSave = async (e) => {
    e.preventDefault();
    if (!activeLead) return;
    setSavingDrawer(true);
    try {
      await quickUpdate(
        activeLead._id,
        {
          status: activeLead.status,
          priority: activeLead.priority || 'Warm',
          dealValue: Number(activeLead.dealValue) || 0,
          assignedTo: activeLead.assignedTo || 'Suraj Kumar',
          followUpDate: activeLead.followUpDate || '',
          adminNotes: activeLead.adminNotes || '',
          newActivity: activityText.trim() || undefined,
        },
        'Lead CRM record saved!'
      );
      setActivityText('');
    } finally {
      setSavingDrawer(false);
    }
  };

  const convertToProject = async (lead) => {
    try {
      await apiRequest('/api/admin/projects', {
        method: 'POST',
        body: {
          title: `${lead.company || lead.name} — ${lead.service}`,
          clientName: lead.name,
          clientPhone: lead.phone,
          clientEmail: lead.email,
          service: lead.service,
          totalAmount: Number(lead.dealValue) || 0,
          paidAmount: 0,
          assignedLead: lead.assignedTo || 'Udit Ranjan',
          notes: lead.brief,
        },
      });
      await quickUpdate(
        lead._id,
        { status: 'Won', newActivity: 'Converted lead to Active Client Project.' },
        'Lead converted to Active Project!'
      );
    } catch (err) {
      alert(err.message);
    }
  };

  const createManualLead = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/api/public/leads', { method: 'POST', body: newLead });
      setNewLead({
        name: '',
        phone: '',
        email: '',
        company: '',
        service: 'Business Website',
        budget: '₹25,000 – ₹50,000',
        brief: '',
      });
      setShowAddModal(false);
      await onRefresh('New lead added to CRM!');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#121316] p-4">
        <div className="flex flex-1 flex-wrap items-center gap-2.5 min-w-[240px]">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone, service..."
              className="w-full rounded-xl border border-white/15 bg-white/5 pl-9 pr-3 py-2 text-xs text-white focus:border-[#5CE614] focus:outline-none"
            />
          </div>

          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="rounded-xl border border-white/15 bg-[#0A0A0A] px-3 py-2 text-xs text-white"
          >
            <option value="All">All Stages</option>
            {STAGES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="rounded-xl border border-white/15 bg-[#0A0A0A] px-3 py-2 text-xs text-white"
          >
            <option value="All">All Priority</option>
            {PRIORITIES.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-white/15 bg-[#0A0A0A] p-0.5">
            <button
              type="button"
              onClick={() => setView('list')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                view === 'list' ? 'bg-[#5CE614] text-black' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <List className="h-3.5 w-3.5" /> List
            </button>
            <button
              type="button"
              onClick={() => setView('kanban')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                view === 'kanban' ? 'bg-[#5CE614] text-black' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" /> Pipeline
            </button>
          </div>

          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-zinc-200 hover:bg-white/10 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" /> Export CSV
          </button>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="ta-lime-btn inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" /> Add Lead
          </button>
        </div>
      </div>

      {/* LIST VIEW */}
      {view === 'list' && (
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#121316] p-10 text-center text-sm text-zinc-400">
              No leads match your current filter.
            </div>
          ) : (
            filtered.map((lead) => {
              const waUrl = cleanWhatsAppUrl(lead.phone, lead.name, lead.service);
              return (
                <div
                  key={lead._id}
                  className="rounded-2xl border border-white/10 bg-[#121316] p-4 sm:p-5 hover:border-[#5CE614]/40 transition-all flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
                >
                  <div
                    onClick={() => setActiveLead(lead)}
                    className="space-y-1.5 flex-1 cursor-pointer min-w-0"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-extrabold text-white text-sm sm:text-base">
                        {lead.name}
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                          PRIORITY_BADGE[lead.priority || 'Warm']
                        }`}
                      >
                        {lead.priority || 'Warm'}
                      </span>
                      {lead.dealValue > 0 && (
                        <span className="rounded-full bg-[#5CE614]/15 px-2.5 py-0.5 text-[11px] font-extrabold text-[#65F31B]">
                          ₹{Number(lead.dealValue).toLocaleString('en-IN')}
                        </span>
                      )}
                      {lead.followUpDate && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-amber-300">
                          <Calendar className="h-3 w-3" /> {lead.followUpDate}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                      {lead.phone && <span className="text-[#65F31B] font-semibold">{lead.phone}</span>}
                      {lead.email && !lead.email.endsWith('.local') && <span>· {lead.email}</span>}
                      <span>· {lead.service}</span>
                      <span>· Owner: {lead.assignedTo || 'Suraj Kumar'}</span>
                    </div>

                    <p className="text-xs text-zinc-300 line-clamp-1">{lead.brief}</p>
                  </div>

                  {/* Quick Actions */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {waUrl && (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noreferrer"
                        title="Chat on WhatsApp"
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500/25"
                      >
                        <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                      </a>
                    )}
                    {lead.phone && (
                      <a
                        href={`tel:${lead.phone}`}
                        title="Call Lead"
                        className="rounded-lg border border-white/15 bg-white/5 p-2 text-zinc-300 hover:text-white"
                      >
                        <Phone className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {lead.email && !lead.email.endsWith('.local') && (
                      <a
                        href={`mailto:${lead.email}`}
                        title="Email Lead"
                        className="rounded-lg border border-white/15 bg-white/5 p-2 text-zinc-300 hover:text-white"
                      >
                        <Mail className="h-3.5 w-3.5" />
                      </a>
                    )}

                    <select
                      value={lead.status}
                      onChange={(e) => quickUpdate(lead._id, { status: e.target.value }, 'Stage updated.')}
                      className="rounded-lg border border-white/15 bg-[#0A0A0A] px-2.5 py-2 text-xs font-semibold text-white"
                    >
                      {STAGES.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => setActiveLead(lead)}
                      className="rounded-lg border border-[#5CE614]/40 bg-[#5CE614]/10 px-3 py-2 text-xs font-bold text-[#65F31B] hover:bg-[#5CE614]/20 cursor-pointer"
                    >
                      Details
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteLead(lead._id)}
                      className="rounded-lg border border-red-500/30 p-2 text-red-400 hover:bg-red-500/15 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* KANBAN PIPELINE VIEW */}
      {view === 'kanban' && (
        <div className="flex overflow-x-auto gap-4 pb-4">
          {KANBAN_STAGES.map((stage) => {
            const colLeads = filtered.filter((l) => l.status === stage);
            const colTotal = colLeads.reduce((s, l) => s + (Number(l.dealValue) || 0), 0);
            return (
              <div
                key={stage}
                className="w-72 shrink-0 rounded-2xl border border-white/10 bg-[#121316] p-3.5 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <div>
                    <div className="text-xs font-extrabold text-white">{stage}</div>
                    <div className="text-[10px] text-[#65F31B] font-mono-code">
                      ₹{colTotal.toLocaleString('en-IN')}
                    </div>
                  </div>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-bold text-zinc-300">
                    {colLeads.length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {colLeads.map((l) => (
                    <div
                      key={l._id}
                      onClick={() => setActiveLead(l)}
                      className="rounded-xl border border-white/10 bg-[#0A0A0A] p-3.5 space-y-2 hover:border-[#5CE614]/60 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-extrabold text-white">{l.name}</span>
                        <span
                          className={`rounded-full border px-1.5 py-0.5 text-[9px] font-bold ${
                            PRIORITY_BADGE[l.priority || 'Warm']
                          }`}
                        >
                          {l.priority || 'Warm'}
                        </span>
                      </div>
                      <div className="text-[11px] text-zinc-400 truncate">{l.service}</div>
                      {l.dealValue > 0 && (
                        <div className="text-xs font-extrabold text-[#65F31B]">
                          ₹{Number(l.dealValue).toLocaleString('en-IN')}
                        </div>
                      )}
                      <div className="flex items-center justify-between text-[10px] text-zinc-500 pt-1 border-t border-white/5">
                        <span>{l.assignedTo || 'Suraj Kumar'}</span>
                        <span>{l.phone || 'No phone'}</span>
                      </div>
                    </div>
                  ))}
                  {colLeads.length === 0 && (
                    <div className="py-6 text-center text-[11px] text-zinc-600">Empty</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* SLIDE-OVER LEAD CRM DETAIL DRAWER */}
      {activeLead && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
          <div className="h-full w-full max-w-lg overflow-y-auto border-l border-[#5CE614]/30 bg-[#0D0E10] p-6 space-y-6">
            <div className="flex items-start justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-xl font-extrabold text-white">{activeLead.name}</h3>
                <p className="text-xs text-zinc-400">
                  {activeLead.service} · Added{' '}
                  {new Date(activeLead.createdAt).toLocaleDateString('en-IN')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveLead(null)}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Quick Contact & Convert Row */}
            <div className="flex flex-wrap gap-2">
              {cleanWhatsAppUrl(activeLead.phone, activeLead.name, activeLead.service) && (
                <a
                  href={cleanWhatsAppUrl(activeLead.phone, activeLead.name, activeLead.service)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 px-3.5 py-2 text-xs font-bold text-emerald-300"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp Client
                </a>
              )}
              <button
                type="button"
                onClick={() => convertToProject(activeLead)}
                className="ta-lime-btn inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold cursor-pointer"
              >
                <FolderPlus className="h-4 w-4" /> Convert to Active Project
              </button>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs text-zinc-300 space-y-1">
              <div className="text-[10px] font-bold uppercase text-zinc-500">Client Brief</div>
              <p className="leading-relaxed">{activeLead.brief}</p>
            </div>

            <form onSubmit={handleDrawerSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-zinc-400 mb-1">Stage</label>
                  <select
                    value={activeLead.status}
                    onChange={(e) => setActiveLead({ ...activeLead, status: e.target.value })}
                    className="w-full rounded-lg border border-white/15 bg-[#121316] px-3 py-2 text-xs text-white"
                  >
                    {STAGES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-zinc-400 mb-1">Priority</label>
                  <select
                    value={activeLead.priority || 'Warm'}
                    onChange={(e) => setActiveLead({ ...activeLead, priority: e.target.value })}
                    className="w-full rounded-lg border border-white/15 bg-[#121316] px-3 py-2 text-xs text-white"
                  >
                    {PRIORITIES.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-zinc-400 mb-1">Deal Value (INR ₹)</label>
                  <div className="relative">
                    <IndianRupee className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#65F31B]" />
                    <input
                      type="number"
                      min="0"
                      value={activeLead.dealValue || ''}
                      onChange={(e) => setActiveLead({ ...activeLead, dealValue: e.target.value })}
                      placeholder="45000"
                      className="w-full rounded-lg border border-white/15 bg-white/5 pl-8 pr-3 py-2 text-xs text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] text-zinc-400 mb-1">Assigned Owner</label>
                  <select
                    value={activeLead.assignedTo || 'Suraj Kumar'}
                    onChange={(e) => setActiveLead({ ...activeLead, assignedTo: e.target.value })}
                    className="w-full rounded-lg border border-white/15 bg-[#121316] px-3 py-2 text-xs text-white"
                  >
                    {OWNERS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-zinc-400 mb-1">Next Follow-Up Date</label>
                <input
                  type="date"
                  value={activeLead.followUpDate || ''}
                  onChange={(e) => setActiveLead({ ...activeLead, followUpDate: e.target.value })}
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] text-zinc-400 mb-1">
                  Log New Call / Follow-Up Activity
                </label>
                <div className="flex gap-2">
                  <input
                    value={activityText}
                    onChange={(e) => setActivityText(e.target.value)}
                    placeholder="e.g. Sent ₹45k proposal on WhatsApp..."
                    className="flex-1 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingDrawer}
                className="w-full ta-lime-btn inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-extrabold cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                {savingDrawer ? 'Saving...' : 'Save CRM Updates'}
              </button>
            </form>

            {/* Activity Log Timeline */}
            <div className="space-y-3 border-t border-white/10 pt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Activity Timeline ({(activeLead.activities || []).length})
              </h4>
              {(activeLead.activities || []).length === 0 ? (
                <p className="text-xs text-zinc-500">No follow-up notes logged yet.</p>
              ) : (
                <div className="space-y-2">
                  {(activeLead.activities || []).map((a, i) => (
                    <div
                      key={a._id || i}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs"
                    >
                      <p className="text-zinc-200">{a.text}</p>
                      <div className="mt-1 text-[10px] text-zinc-500">
                        {a.author} · {new Date(a.createdAt).toLocaleString('en-IN')}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ADD MANUAL LEAD MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-[#5CE614]/40 bg-[#121316] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-white">Add Manual CRM Lead</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={createManualLead} className="space-y-3">
              <input
                required
                placeholder="Client Name *"
                value={newLead.name}
                onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
              />
              <input
                required
                placeholder="Phone / WhatsApp *"
                value={newLead.phone}
                onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
              />
              <input
                placeholder="Email (optional)"
                value={newLead.email}
                onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
              />
              <input
                placeholder="Service (e.g. E-Commerce Store)"
                value={newLead.service}
                onChange={(e) => setNewLead({ ...newLead, service: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
              />
              <textarea
                rows={2}
                placeholder="Notes / Requirements"
                value={newLead.brief}
                onChange={(e) => setNewLead({ ...newLead, brief: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
              />
              <button
                type="submit"
                className="w-full ta-lime-btn rounded-xl py-2.5 text-xs font-extrabold cursor-pointer"
              >
                Save Lead to CRM
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
