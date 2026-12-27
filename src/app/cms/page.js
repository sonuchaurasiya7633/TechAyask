'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Inbox,
  Briefcase,
  MessageSquareQuote,
  LogOut,
  Trash2,
  RefreshCw,
  Settings,
  ArrowLeft,
  UploadCloud,
  Users,
  Layers,
  Pencil,
  KeyRound,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useSite } from '@/context/SiteContext';
import { apiRequest, uploadImageToCloudinary } from '@/lib/api';
import TechayaskLogo from '@/components/TechayaskLogo';

const LEAD_STATUSES = ['New', 'Discovery', 'Proposal Sent', 'Negotiation', 'Won', 'Archived'];
const ICON_OPTIONS = ['Globe', 'Smartphone', 'Layers', 'Cloud', 'Cpu', 'Palette'];

export default function CmsPage() {
  const { user, loading, login, logout } = useAuth();
  const { refreshSite } = useSite();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [tab, setTab] = useState('leads');
  const [data, setData] = useState(null);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState('');

  const [editingTeamId, setEditingTeamId] = useState(null);
  const [teamUploading, setTeamUploading] = useState(false);
  const [teamForm, setTeamForm] = useState({
    name: '',
    tag: '',
    role: '',
    image: '',
    imagePublicId: '',
    bio: '',
    skills: '',
  });

  const [editingServiceId, setEditingServiceId] = useState(null);
  const [serviceForm, setServiceForm] = useState({
    title: '',
    shortDesc: '',
    description: '',
    deliverables: '',
    idealFor: '',
    timeline: '2 – 6 Weeks',
    icon: 'Globe',
  });

  const [caseUploading, setCaseUploading] = useState(false);
  const [caseForm, setCaseForm] = useState({
    title: '',
    client: '',
    industry: 'E-Commerce & Retail',
    category: 'Custom Web Application',
    summary: '',
    challenge: '',
    solution: '',
    image: '',
    imagePublicId: '',
    techStack: 'Next.js, MongoDB, Tailwind CSS',
    duration: '6 Weeks',
  });

  const [reviewForm, setReviewForm] = useState({
    name: '',
    role: '',
    company: '',
    location: 'India',
    projectType: 'Custom Software',
    quote: '',
    rating: 5,
  });

  const [settingsForm, setSettingsForm] = useState({
    contactEmail: '',
    contactPhone: '',
    headquarters: '',
    projectsDelivered: '',
    clientRetention: '',
    uptimeSla: '',
    avgResponseTime: '',
  });
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });
  const [mediaUploading, setMediaUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState('');

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const loadOverview = useCallback(async () => {
    setBusy(true);
    try {
      const res = await apiRequest('/api/admin/overview');
      setData(res);
      if (res.settings) {
        setSettingsForm({
          contactEmail: res.settings.contactEmail || '',
          contactPhone: res.settings.contactPhone || '',
          headquarters: res.settings.headquarters || '',
          projectsDelivered: res.settings.stats?.projectsDelivered || '100%',
          clientRetention: res.settings.stats?.clientRetention || '24/7',
          uptimeSla: res.settings.stats?.uptimeSla || '< 4 hrs',
          avgResponseTime: res.settings.stats?.avgResponseTime || 'NDA',
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    if (user?.role === 'admin') loadOverview();
  }, [user, loadOverview]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setSigningIn(true);
    try {
      const loggedIn = await login(email, password);
      if (loggedIn.role !== 'admin') {
        setAuthError('Access denied. CMS Administrator credentials required.');
      }
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setSigningIn(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0A0A0A] text-zinc-400">
        Loading techAyask CMS...
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0A0A0A] px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border-2 border-[#5CE614]/40 bg-[#121316] p-7 sm:p-9 shadow-2xl space-y-6">
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <TechayaskLogo dark showTagline size="md" />
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#5CE614]/40 bg-[#5CE614]/15 px-3 py-1 text-[11px] font-bold text-[#65F31B]">
              <ShieldCheck className="h-3.5 w-3.5" /> Private CMS Access
            </div>
            <h1 className="text-2xl font-extrabold text-white">techAyask CMS Login</h1>
            <p className="text-xs text-zinc-400">
              Sign in to manage team members, services, case studies, reviews, leads &amp;
              Cloudinary media.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                CMS Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@techayask.com"
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white focus:border-[#5CE614] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white focus:border-[#5CE614] focus:outline-none"
              />
            </div>
            {authError && (
              <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                {authError}
              </p>
            )}
            <button
              type="submit"
              disabled={signingIn}
              className="w-full ta-lime-btn rounded-xl py-3 text-sm font-extrabold disabled:opacity-60 cursor-pointer"
            >
              {signingIn ? 'Verifying...' : 'Sign In to CMS'}
            </button>
          </form>

          <div className="text-center pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-[#65F31B] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Return to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const syncAfterMutation = async (msg) => {
    await loadOverview();
    await refreshSite();
    if (msg) notify(msg);
  };

  const handleTeamPhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setTeamUploading(true);
    try {
      const uploaded = await uploadImageToCloudinary(file, 'techayask/team');
      setTeamForm((prev) => ({ ...prev, image: uploaded.url, imagePublicId: uploaded.publicId }));
      notify('Team photo uploaded to Cloudinary!');
    } catch (err) {
      alert(err.message);
    } finally {
      setTeamUploading(false);
    }
  };

  const saveTeamMember = async (e) => {
    e.preventDefault();
    try {
      if (editingTeamId) {
        await apiRequest(`/api/admin/team/${editingTeamId}`, { method: 'PATCH', body: teamForm });
        setEditingTeamId(null);
        await syncAfterMutation('Team member updated live!');
      } else {
        await apiRequest('/api/admin/team', { method: 'POST', body: teamForm });
        await syncAfterMutation('Team member added live!');
      }
      setTeamForm({ name: '', tag: '', role: '', image: '', imagePublicId: '', bio: '', skills: '' });
    } catch (err) {
      alert(err.message);
    }
  };

  const startEditTeam = (m) => {
    setEditingTeamId(m._id);
    setTeamForm({
      name: m.name,
      tag: m.tag,
      role: m.role,
      image: m.image || '',
      imagePublicId: m.imagePublicId || '',
      bio: m.bio,
      skills: (m.skills || []).join(', '),
    });
  };

  const deleteTeamMember = async (id) => {
    await apiRequest(`/api/admin/team/${id}`, { method: 'DELETE' });
    await syncAfterMutation('Team member removed.');
  };

  const saveService = async (e) => {
    e.preventDefault();
    try {
      if (editingServiceId) {
        await apiRequest(`/api/admin/services/${editingServiceId}`, {
          method: 'PATCH',
          body: serviceForm,
        });
        setEditingServiceId(null);
        await syncAfterMutation('Service updated live!');
      } else {
        await apiRequest('/api/admin/services', { method: 'POST', body: serviceForm });
        await syncAfterMutation('Service published live!');
      }
      setServiceForm({
        title: '',
        shortDesc: '',
        description: '',
        deliverables: '',
        idealFor: '',
        timeline: '2 – 6 Weeks',
        icon: 'Globe',
      });
    } catch (err) {
      alert(err.message);
    }
  };

  const startEditService = (s) => {
    setEditingServiceId(s._id);
    setServiceForm({
      title: s.title,
      shortDesc: s.shortDesc,
      description: s.description,
      deliverables: (s.deliverables || []).join('\n'),
      idealFor: s.idealFor || '',
      timeline: s.timeline || '2 – 6 Weeks',
      icon: s.icon || 'Globe',
    });
  };

  const deleteService = async (id) => {
    await apiRequest(`/api/admin/services/${id}`, { method: 'DELETE' });
    await syncAfterMutation('Service deleted.');
  };

  const handleCaseImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCaseUploading(true);
    try {
      const uploaded = await uploadImageToCloudinary(file, 'techayask/portfolio');
      setCaseForm((prev) => ({ ...prev, image: uploaded.url, imagePublicId: uploaded.publicId }));
      notify('Case study cover uploaded to Cloudinary!');
    } catch (err) {
      alert(err.message);
    } finally {
      setCaseUploading(false);
    }
  };

  const createCaseStudy = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/api/admin/case-studies', { method: 'POST', body: caseForm });
      setCaseForm({
        title: '',
        client: '',
        industry: 'E-Commerce & Retail',
        category: 'Custom Web Application',
        summary: '',
        challenge: '',
        solution: '',
        image: '',
        imagePublicId: '',
        techStack: 'Next.js, MongoDB, Tailwind CSS',
        duration: '6 Weeks',
      });
      await syncAfterMutation('Case study published live!');
    } catch (err) {
      alert(err.message);
    }
  };

  const deleteCaseStudy = async (id) => {
    await apiRequest(`/api/admin/case-studies/${id}`, { method: 'DELETE' });
    await syncAfterMutation('Case study removed.');
  };

  const createReview = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/api/admin/testimonials', { method: 'POST', body: reviewForm });
      setReviewForm({
        name: '',
        role: '',
        company: '',
        location: 'India',
        projectType: 'Custom Software',
        quote: '',
        rating: 5,
      });
      await syncAfterMutation('Testimonial published live!');
    } catch (err) {
      alert(err.message);
    }
  };

  const deleteReview = async (id) => {
    await apiRequest(`/api/admin/testimonials/${id}`, { method: 'DELETE' });
    await syncAfterMutation('Testimonial deleted.');
  };

  const saveSettings = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/api/admin/settings', {
        method: 'PUT',
        body: {
          contactEmail: settingsForm.contactEmail,
          contactPhone: settingsForm.contactPhone,
          headquarters: settingsForm.headquarters,
          stats: {
            projectsDelivered: settingsForm.projectsDelivered,
            clientRetention: settingsForm.clientRetention,
            uptimeSla: settingsForm.uptimeSla,
            avgResponseTime: settingsForm.avgResponseTime,
          },
        },
      });
      await syncAfterMutation('Site settings saved live!');
    } catch (err) {
      alert(err.message);
    }
  };

  const changePassword = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/api/auth/password', { method: 'PUT', body: pwForm });
      setPwForm({ currentPassword: '', newPassword: '' });
      notify('CMS password updated successfully!');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleStandaloneUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMediaUploading(true);
    try {
      const uploaded = await uploadImageToCloudinary(file, 'techayask/media');
      setUploadedUrl(uploaded.url);
      notify('Uploaded to Cloudinary!');
    } catch (err) {
      alert(err.message);
    } finally {
      setMediaUploading(false);
    }
  };

  const stats = data?.stats || {};

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-7">
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-[#5CE614] bg-[#0A0A0A] px-4 py-3 text-xs font-bold text-[#65F31B] shadow-2xl">
            {toast}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#5CE614]/30 bg-[#121316] p-5">
          <div className="flex items-center gap-4">
            <TechayaskLogo dark size="sm" />
            <div className="border-l border-white/15 pl-4">
              <h1 className="text-lg font-extrabold text-white">End-to-End CMS Control Center</h1>
              <p className="text-xs text-zinc-400">
                {user.email} · Cloudinary (<span className="text-[#65F31B]">knz0hjk2</span>)
                Connected
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> View Live Site
            </Link>
            <button
              type="button"
              onClick={loadOverview}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/10 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${busy ? 'animate-spin' : ''}`} /> Refresh
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-300 hover:bg-red-500/20 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" /> Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: 'Total Leads', value: stats.totalLeads ?? 0 },
            { label: 'New Inquiries', value: stats.newLeads ?? 0 },
            { label: 'Team Members', value: stats.teamCount ?? 0 },
            { label: 'Services', value: stats.serviceCount ?? 0 },
            { label: 'Case Studies', value: stats.publishedCases ?? 0 },
            { label: 'Testimonials', value: stats.reviewCount ?? 0 },
          ].map((k) => (
            <div key={k.label} className="rounded-2xl border border-white/10 bg-[#121316] p-4">
              <div className="text-2xl font-extrabold text-[#65F31B]">{k.value}</div>
              <div className="text-[11px] text-zinc-400 mt-0.5">{k.label}</div>
            </div>
          ))}
        </div>

        <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap gap-2 border-b border-white/10 pb-3">
          {[
            { id: 'leads', label: 'Inquiries', icon: Inbox },
            { id: 'team', label: 'Team Members', icon: Users },
            { id: 'services', label: 'Services', icon: Layers },
            { id: 'cases', label: 'Case Studies', icon: Briefcase },
            { id: 'reviews', label: 'Testimonials', icon: MessageSquareQuote },
            { id: 'settings', label: 'Settings & Media', icon: Settings },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                tab === t.id
                  ? 'ta-lime-btn'
                  : 'border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10'
              }`}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'leads' && (
          <div className="space-y-4">
            {(data?.leads || []).length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#121316] p-8 text-center text-sm text-zinc-400">
                No inquiries received yet. Website submissions appear here automatically.
              </div>
            ) : (
              (data?.leads || []).map((lead) => (
                <div
                  key={lead._id}
                  className="rounded-2xl border border-white/10 bg-[#121316] p-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
                >
                  <div className="space-y-1.5 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold text-white text-sm">{lead.name}</span>
                      {lead.phone && <span className="text-[#65F31B] font-bold">{lead.phone}</span>}
                      {lead.email && !lead.email.endsWith('.local') && (
                        <span className="text-zinc-400">· {lead.email}</span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2 text-[11px]">
                      <span className="rounded bg-[#5CE614]/15 px-2 py-0.5 text-[#65F31B]">
                        {lead.service}
                      </span>
                      <span className="rounded bg-white/10 px-2 py-0.5 text-zinc-300">
                        Budget: {lead.budget}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed pt-1">{lead.brief}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      value={lead.status}
                      onChange={async (e) => {
                        await apiRequest(`/api/admin/leads/${lead._id}`, {
                          method: 'PATCH',
                          body: { status: e.target.value },
                        });
                        await syncAfterMutation('Lead status updated.');
                      }}
                      className="rounded-lg border border-white/15 bg-[#0A0A0A] px-3 py-2 text-xs text-white"
                    >
                      {LEAD_STATUSES.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={async () => {
                        await apiRequest(`/api/admin/leads/${lead._id}`, { method: 'DELETE' });
                        await syncAfterMutation('Lead deleted.');
                      }}
                      className="rounded-lg border border-red-500/30 p-2 text-red-400 hover:bg-red-500/15 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'team' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={saveTeamMember}
              className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#121316] p-6 space-y-3 h-fit"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-white">
                  {editingTeamId ? 'Edit Team Member' : 'Add Team Member'}
                </h2>
                {editingTeamId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingTeamId(null);
                      setTeamForm({ name: '', tag: '', role: '', image: '', imagePublicId: '', bio: '', skills: '' });
                    }}
                    className="text-xs text-zinc-400 hover:text-white cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-[#5CE614] bg-black shrink-0">
                  {teamForm.image ? (
                    <img src={teamForm.image} alt="Preview" className="h-full w-full object-cover object-top" />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-[10px] text-zinc-500">
                      No Photo
                    </div>
                  )}
                </div>
                <label className="flex-1 cursor-pointer">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#5CE614]/15 border border-[#5CE614]/40 px-3 py-2 text-xs font-bold text-[#65F31B] hover:bg-[#5CE614]/25">
                    <UploadCloud className="h-4 w-4" />
                    {teamUploading ? 'Uploading to Cloudinary...' : 'Upload Photo (Cloudinary)'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleTeamPhotoUpload}
                    disabled={teamUploading}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  placeholder="Full Name *"
                  value={teamForm.name}
                  onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })}
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                />
                <input
                  required
                  placeholder="Tag (e.g. Founder, CEO) *"
                  value={teamForm.tag}
                  onChange={(e) => setTeamForm({ ...teamForm, tag: e.target.value })}
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                />
              </div>
              <input
                required
                placeholder="Role Subtitle *"
                value={teamForm.role}
                onChange={(e) => setTeamForm({ ...teamForm, role: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
              />
              <textarea
                required
                rows={3}
                placeholder="Short Bio *"
                value={teamForm.bio}
                onChange={(e) => setTeamForm({ ...teamForm, bio: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
              />
              <input
                placeholder="Skills (comma separated)"
                value={teamForm.skills}
                onChange={(e) => setTeamForm({ ...teamForm, skills: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
              />
              <button
                type="submit"
                className="w-full ta-lime-btn rounded-lg py-2.5 text-xs font-extrabold cursor-pointer"
              >
                {editingTeamId ? 'Update Team Member' : 'Save Team Member Live'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {(data?.teamMembers || []).map((m) => (
                <div
                  key={m._id}
                  className="rounded-xl border border-white/10 bg-[#121316] p-4 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={m.image}
                      alt={m.name}
                      className="h-12 w-12 rounded-full object-cover object-top border-2 border-[#5CE614] shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white">{m.name}</span>
                        <span className="rounded-full bg-[#5CE614]/20 px-2 py-0.5 text-[10px] font-bold text-[#65F31B]">
                          {m.tag}
                        </span>
                      </div>
                      <div className="text-xs text-zinc-400">{m.role}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startEditTeam(m)}
                      className="rounded-lg border border-white/15 p-2 text-zinc-300 hover:border-[#5CE614] hover:text-[#65F31B] cursor-pointer"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteTeamMember(m._id)}
                      className="rounded-lg border border-red-500/30 p-2 text-red-400 hover:bg-red-500/15 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'services' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={saveService}
              className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#121316] p-6 space-y-3 h-fit"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-white">
                  {editingServiceId ? 'Edit Service' : 'Add New Service'}
                </h2>
                {editingServiceId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingServiceId(null);
                      setServiceForm({
                        title: '',
                        shortDesc: '',
                        description: '',
                        deliverables: '',
                        idealFor: '',
                        timeline: '2 – 6 Weeks',
                        icon: 'Globe',
                      });
                    }}
                    className="text-xs text-zinc-400 hover:text-white cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
              <input
                required
                placeholder="Service Title *"
                value={serviceForm.title}
                onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  placeholder="Timeline (e.g. 2 – 5 Weeks)"
                  value={serviceForm.timeline}
                  onChange={(e) => setServiceForm({ ...serviceForm, timeline: e.target.value })}
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                />
                <select
                  value={serviceForm.icon}
                  onChange={(e) => setServiceForm({ ...serviceForm, icon: e.target.value })}
                  className="rounded-lg border border-white/15 bg-[#0A0A0A] px-3 py-2 text-xs text-white"
                >
                  {ICON_OPTIONS.map((ic) => (
                    <option key={ic}>{ic}</option>
                  ))}
                </select>
              </div>
              <textarea
                required
                rows={2}
                placeholder="Short Card Summary *"
                value={serviceForm.shortDesc}
                onChange={(e) => setServiceForm({ ...serviceForm, shortDesc: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
              />
              <textarea
                rows={3}
                placeholder="Detailed Description"
                value={serviceForm.description}
                onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
              />
              <textarea
                rows={3}
                placeholder="Deliverables (one per line)"
                value={serviceForm.deliverables}
                onChange={(e) => setServiceForm({ ...serviceForm, deliverables: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
              />
              <button
                type="submit"
                className="w-full ta-lime-btn rounded-lg py-2.5 text-xs font-extrabold cursor-pointer"
              >
                {editingServiceId ? 'Update Service Live' : 'Publish Service Live'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {(data?.services || []).map((s) => (
                <div
                  key={s._id}
                  className="rounded-xl border border-white/10 bg-[#121316] p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-sm font-bold text-white">{s.title}</div>
                    <div className="text-xs text-zinc-400">
                      {s.timeline} · {s.shortDesc}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditService(s)}
                      className="rounded-lg border border-white/15 p-2 text-zinc-300 hover:border-[#5CE614] hover:text-[#65F31B] cursor-pointer"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteService(s._id)}
                      className="rounded-lg border border-red-500/30 p-2 text-red-400 hover:bg-red-500/15 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'cases' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={createCaseStudy}
              className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#121316] p-6 space-y-3 h-fit"
            >
              <h2 className="text-base font-bold text-white">Publish New Case Study</h2>

              <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#5CE614]/50 bg-white/[0.03] p-3 text-xs font-bold text-[#65F31B] cursor-pointer hover:bg-white/[0.06]">
                <UploadCloud className="h-4 w-4" />
                {caseUploading
                  ? 'Uploading Cover to Cloudinary...'
                  : caseForm.image
                  ? 'Cover Uploaded ✓ (Click to Change)'
                  : 'Upload Case Cover Image (Cloudinary)'}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCaseImageUpload}
                  disabled={caseUploading}
                  className="hidden"
                />
              </label>

              <input
                required
                placeholder="Case Study Title *"
                value={caseForm.title}
                onChange={(e) => setCaseForm({ ...caseForm, title: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  placeholder="Client Name *"
                  value={caseForm.client}
                  onChange={(e) => setCaseForm({ ...caseForm, client: e.target.value })}
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                />
                <input
                  required
                  placeholder="Industry"
                  value={caseForm.industry}
                  onChange={(e) => setCaseForm({ ...caseForm, industry: e.target.value })}
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                />
              </div>
              <textarea
                required
                rows={2}
                placeholder="Executive Summary *"
                value={caseForm.summary}
                onChange={(e) => setCaseForm({ ...caseForm, summary: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
              />
              <textarea
                required
                rows={2}
                placeholder="Business Challenge *"
                value={caseForm.challenge}
                onChange={(e) => setCaseForm({ ...caseForm, challenge: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
              />
              <textarea
                required
                rows={2}
                placeholder="techAyask Solution *"
                value={caseForm.solution}
                onChange={(e) => setCaseForm({ ...caseForm, solution: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
              />
              <button
                type="submit"
                className="w-full ta-lime-btn rounded-lg py-2.5 text-xs font-extrabold cursor-pointer"
              >
                Publish Case Study Live
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {(data?.caseStudies || []).map((cs) => (
                <div
                  key={cs._id}
                  className="rounded-xl border border-white/10 bg-[#121316] p-4 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    {cs.image && (
                      <img
                        src={cs.image}
                        alt={cs.title}
                        className="h-12 w-16 rounded-lg object-cover border border-white/15 shrink-0"
                      />
                    )}
                    <div>
                      <div className="text-sm font-bold text-white">{cs.title}</div>
                      <div className="text-xs text-zinc-400">
                        {cs.client} · {cs.industry} · {cs.duration}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteCaseStudy(cs._id)}
                    className="rounded-lg border border-red-500/30 p-2 text-red-400 hover:bg-red-500/15 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'reviews' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={createReview}
              className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#121316] p-6 space-y-3 h-fit"
            >
              <h2 className="text-base font-bold text-white">Add Verified Testimonial</h2>
              <input
                required
                placeholder="Client Name *"
                value={reviewForm.name}
                onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  placeholder="Role *"
                  value={reviewForm.role}
                  onChange={(e) => setReviewForm({ ...reviewForm, role: e.target.value })}
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                />
                <input
                  required
                  placeholder="Company *"
                  value={reviewForm.company}
                  onChange={(e) => setReviewForm({ ...reviewForm, company: e.target.value })}
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                />
              </div>
              <textarea
                required
                rows={3}
                placeholder="Client Quote *"
                value={reviewForm.quote}
                onChange={(e) => setReviewForm({ ...reviewForm, quote: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
              />
              <button
                type="submit"
                className="w-full ta-lime-btn rounded-lg py-2.5 text-xs font-extrabold cursor-pointer"
              >
                Publish Review
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {(data?.testimonials || []).map((t) => (
                <div
                  key={t._id}
                  className="rounded-xl border border-white/10 bg-[#121316] p-4 flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="text-sm font-bold text-white">
                      {t.name}{' '}
                      <span className="font-normal text-zinc-400">
                        — {t.role}, {t.company}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-zinc-300">“{t.quote}”</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteReview(t._id)}
                    className="rounded-lg border border-red-500/30 p-2 text-red-400 hover:bg-red-500/15 shrink-0 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'settings' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={saveSettings}
              className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#121316] p-6 space-y-4 h-fit"
            >
              <h2 className="text-base font-bold text-white">Company Contact &amp; Metrics</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Contact Email</label>
                  <input
                    value={settingsForm.contactEmail}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, contactEmail: e.target.value })
                    }
                    className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Contact Phone</label>
                  <input
                    value={settingsForm.contactPhone}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, contactPhone: e.target.value })
                    }
                    className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Headquarters</label>
                <input
                  value={settingsForm.headquarters}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, headquarters: e.target.value })
                  }
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-4">
                {[
                  { key: 'projectsDelivered', label: 'Metric 1' },
                  { key: 'clientRetention', label: 'Metric 2' },
                  { key: 'uptimeSla', label: 'Metric 3' },
                  { key: 'avgResponseTime', label: 'Metric 4' },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="block text-xs text-zinc-400 mb-1">{f.label}</label>
                    <input
                      value={settingsForm[f.key]}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, [f.key]: e.target.value })
                      }
                      className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                    />
                  </div>
                ))}
              </div>
              <button
                type="submit"
                className="ta-lime-btn rounded-lg px-5 py-2.5 text-xs font-extrabold cursor-pointer"
              >
                Save Site Settings
              </button>
            </form>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-[#5CE614]/40 bg-[#121316] p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <UploadCloud className="h-5 w-5 text-[#65F31B]" />
                  Cloudinary Media Uploader
                </div>
                <label className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#5CE614]/50 bg-white/[0.03] p-5 text-center cursor-pointer hover:bg-white/[0.06]">
                  <span className="text-xs font-bold text-[#65F31B]">
                    {mediaUploading ? 'Uploading...' : 'Choose Image to Upload to Cloudinary'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleStandaloneUpload}
                    disabled={mediaUploading}
                    className="hidden"
                  />
                </label>
                {uploadedUrl && (
                  <div className="space-y-2 rounded-xl border border-[#5CE614]/30 bg-[#5CE614]/10 p-3">
                    <img src={uploadedUrl} alt="Uploaded" className="h-28 w-full rounded-lg object-cover" />
                    <input
                      readOnly
                      value={uploadedUrl}
                      onClick={(e) => e.target.select()}
                      className="w-full rounded bg-black/60 px-2.5 py-1.5 font-mono-code text-[11px] text-[#65F31B]"
                    />
                  </div>
                )}
              </div>

              <form
                onSubmit={changePassword}
                className="rounded-2xl border border-white/10 bg-[#121316] p-6 space-y-3"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <KeyRound className="h-4 w-4 text-[#65F31B]" />
                  Change CMS Password
                </div>
                <input
                  type="password"
                  required
                  placeholder="Current Password"
                  value={pwForm.currentPassword}
                  onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                />
                <input
                  type="password"
                  required
                  minLength={8}
                  placeholder="New Password (min 8 chars)"
                  value={pwForm.newPassword}
                  onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg border border-[#5CE614]/40 bg-[#5CE614]/15 py-2 text-xs font-bold text-[#65F31B] hover:bg-[#5CE614]/25 cursor-pointer"
                >
                  Update Password
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
