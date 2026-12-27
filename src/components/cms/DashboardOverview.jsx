'use client';

import {
  IndianRupee,
  TrendingUp,
  Flame,
  FolderKanban,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Users,
} from 'lucide-react';

const FUNNEL_STAGES = [
  { key: 'New', color: 'bg-[#5CE614]' },
  { key: 'Discovery', color: 'bg-sky-400' },
  { key: 'Proposal Sent', color: 'bg-amber-400' },
  { key: 'Negotiation', color: 'bg-purple-400' },
  { key: 'Won', color: 'bg-emerald-400' },
];

export default function DashboardOverview({ data, onNavigate }) {
  const stats = data?.stats || {};
  const leads = data?.leads || [];
  const projects = data?.projects || [];

  const totalLeads = Math.max(1, leads.length);
  const hotLeads = leads.filter((l) => l.priority === 'Hot' && !['Won', 'Lost', 'Archived'].includes(l.status));
  const recentLeads = leads.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Executive Financial & Growth KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[#5CE614]/30 bg-gradient-to-br from-[#121612] to-[#121316] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400">Open Pipeline Value</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5CE614]/15 text-[#65F31B]">
              <IndianRupee className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-2xl sm:text-3xl font-extrabold text-white font-display">
            ₹{(stats.pipelineValue || 0).toLocaleString('en-IN')}
          </div>
          <div className="mt-1 text-[11px] text-[#65F31B] font-semibold">
            {stats.totalLeads || 0} total leads · {stats.newLeads || 0} new
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#121316] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400">Collected Revenue</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-2xl sm:text-3xl font-extrabold text-white font-display">
            ₹{(stats.totalCollected || 0).toLocaleString('en-IN')}
          </div>
          <div className="mt-1 text-[11px] text-amber-400 font-medium">
            Pending: ₹{(stats.pendingReceivables || 0).toLocaleString('en-IN')}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#121316] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400">Lead Conversion</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
              <TrendingUp className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-2xl sm:text-3xl font-extrabold text-white font-display">
            {stats.conversionRate || 0}%
          </div>
          <div className="mt-1 text-[11px] text-zinc-400">
            {stats.wonLeads || 0} won deals · {stats.hotLeads || 0} hot leads
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#121316] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400">Active Projects</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/15 text-purple-400">
              <FolderKanban className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-2xl sm:text-3xl font-extrabold text-white font-display">
            {stats.activeProjects || 0}
          </div>
          <div className="mt-1 text-[11px] text-zinc-400">
            Contracted: ₹{(stats.totalContracted || 0).toLocaleString('en-IN')}
          </div>
        </div>
      </div>

      {/* Funnel Chart + Hot Leads / Active Projects */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Pipeline Funnel Breakdown */}
        <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#121316] p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-extrabold text-white">Sales Pipeline Funnel</h2>
              <p className="text-xs text-zinc-400">Distribution across CRM stages</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('leads')}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#65F31B] hover:underline cursor-pointer"
            >
              Open CRM <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-3.5">
            {FUNNEL_STAGES.map((stage) => {
              const stageLeads = leads.filter((l) => l.status === stage.key);
              const pct = Math.round((stageLeads.length / totalLeads) * 100);
              const val = stageLeads.reduce((s, l) => s + (Number(l.dealValue) || 0), 0);
              return (
                <div key={stage.key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-zinc-200">{stage.key}</span>
                    <span className="font-mono-code text-zinc-400">
                      {stageLeads.length} leads
                      {val > 0 ? ` · ₹${val.toLocaleString('en-IN')}` : ''}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${stage.color}`}
                      style={{ width: `${Math.max(pct, stageLeads.length > 0 ? 6 : 0)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Inquiries & Priority Watchlist */}
        <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#121316] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-orange-400" />
              <h2 className="text-base font-extrabold text-white">Recent Leads &amp; Follow-Ups</h2>
            </div>
            <span className="rounded-full bg-[#5CE614]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#65F31B]">
              {hotLeads.length} Hot
            </span>
          </div>

          {recentLeads.length === 0 ? (
            <p className="py-8 text-center text-xs text-zinc-500">
              No leads yet. Inquiries from techayask.com will appear here live.
            </p>
          ) : (
            <div className="space-y-2.5">
              {recentLeads.map((l) => (
                <div
                  key={l._id}
                  onClick={() => onNavigate('leads')}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 hover:border-[#5CE614]/40 cursor-pointer transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-xs font-bold text-white">{l.name}</span>
                      <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-zinc-300">
                        {l.status}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate text-[11px] text-zinc-400">
                      {l.service} {l.phone ? `· ${l.phone}` : ''}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    {l.dealValue > 0 ? (
                      <div className="text-xs font-extrabold text-[#65F31B]">
                        ₹{Number(l.dealValue).toLocaleString('en-IN')}
                      </div>
                    ) : (
                      <div className="text-[11px] text-zinc-500">No quote</div>
                    )}
                    <div className="text-[10px] text-zinc-500 flex items-center justify-end gap-1">
                      <Clock className="h-2.5 w-2.5" />
                      {new Date(l.createdAt).toLocaleDateString('en-IN')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Row: Active Projects + CMS Health */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#121316] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-white">Active Client Projects</h2>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="text-xs font-bold text-[#65F31B] hover:underline cursor-pointer"
            >
              Manage Projects →
            </button>
          </div>
          {projects.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/15 p-6 text-center text-xs text-zinc-400">
              No active client projects tracked yet. Convert a lead or add a project in the Projects
              tab.
            </div>
          ) : (
            <div className="space-y-3">
              {projects.slice(0, 4).map((p) => (
                <div
                  key={p._id}
                  className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">
                      {p.title}{' '}
                      <span className="font-normal text-zinc-400">({p.clientName})</span>
                    </span>
                    <span className="font-mono-code font-bold text-[#65F31B]">{p.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-[#5CE614]"
                      style={{ width: `${p.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#121316] p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-[#65F31B]" />
            <h2 className="text-base font-extrabold text-white">Live CMS Content Summary</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Team Members', value: stats.teamCount || 0, tab: 'team' },
              { label: 'Services', value: stats.serviceCount || 0, tab: 'services' },
              { label: 'Case Studies', value: stats.publishedCases || 0, tab: 'cases' },
              { label: 'Testimonials', value: stats.reviewCount || 0, tab: 'reviews' },
            ].map((c) => (
              <button
                key={c.label}
                type="button"
                onClick={() => onNavigate(c.tab)}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left hover:border-[#5CE614]/50 transition-colors cursor-pointer"
              >
                <div className="text-xl font-extrabold text-white">{c.value}</div>
                <div className="text-[11px] text-zinc-400 mt-0.5">{c.label}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
