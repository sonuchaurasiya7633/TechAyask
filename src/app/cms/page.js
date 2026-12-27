'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  LayoutDashboard,
  Inbox,
  FolderKanban,
  Users,
  Layers,
  Briefcase,
  MessageSquareQuote,
  Settings,
  LogOut,
  Trash2,
  RefreshCw,
  ArrowLeft,
  UploadCloud,
  Pencil,
  KeyRound,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useSite } from '@/context/SiteContext';
import { apiRequest, uploadImageToCloudinary } from '@/lib/api';
import TechayaskLogo from '@/components/TechayaskLogo';
import DashboardOverview from '@/components/cms/DashboardOverview';
import LeadsCrm from '@/components/cms/LeadsCrm';
import ProjectsTracker from '@/components/cms/ProjectsTracker';

const ICON_OPTIONS = ['Globe', 'Smartphone', 'Layers', 'Cloud', 'Cpu', 'Palette'];

const NAV_GROUPS = [
  {
    title: 'CRM Suite',
    items: [
      { id: 'overview', label: 'Executive Overview', icon: LayoutDashboard },
      { id: 'leads', label: 'Leads & Pipeline', icon: Inbox, badgeKey: 'newLeads' },
      { id: 'projects', label: 'Projects & Revenue', icon: FolderKanban, badgeKey: 'activeProjects' },
    ],
  },
  {
    title: 'Website CMS',
    items: [
      { id: 'team', label: 'Team Members', icon: Users },
      { id: 'services', label: 'Services Catalog', icon: Layers },
      { id: 'cases', label: 'Case Studies', icon: Briefcase },
      { id: 'reviews', label: 'Testimonials', icon: MessageSquareQuote },
      { id: 'settings', label: 'Settings & Media', icon: Settings },
    ],
  },
];

export default function CmsPage() {
  const { user, loading, login, logout } = useAuth();
  const { refreshSite } = useSite();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [tab, setTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [data, setData] = useState(null);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState('');

  // Team Form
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

  // Service Form
  const [editingServiceId, setEditingServiceId] = useState(null);
  const [serviceForm, setServiceForm] = useState({
    title: '',
    shortDesc: '',
    description: '',
    deliverables: '',
    idealFor: '',
    timeline: '2 – 5 Weeks',
    icon: 'Globe',
  });

  // Case Study Form
  const [editingCaseId, setEditingCaseId] = useState(null);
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
    duration: '6 Weeks',
  });

  // Testimonial Form
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [reviewForm, setReviewForm] = useState({
    name: '',
    role: '',
    company: '',
    location: 'India',
    projectType: 'Custom Software',
    quote: '',
    rating: 5,
  });

  // Settings & Password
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
        setAuthError('Access denied. Administrator credentials required.');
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
        Loading techAyask CRM &amp; CMS...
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
              <ShieldCheck className="h-3.5 w-3.5" /> Private CRM &amp; CMS Access
            </div>
            <h1 className="text-2xl font-extrabold text-white">techAyask Workspace Login</h1>
            <p className="text-xs text-zinc-400">
              Sign in to manage leads, sales pipeline, client projects, revenue &amp; website CMS.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">Admin Email</label>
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
              {signingIn ? 'Verifying...' : 'Sign In to Workspace'}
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

  // Team handlers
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

  // Service handlers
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
        timeline: '2 – 5 Weeks',
        icon: 'Globe',
      });
    } catch (err) {
      alert(err.message);
    }
  };

  // Case study handlers
  const handleCaseImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCaseUploading(true);
    try {
      const uploaded = await uploadImageToCloudinary(file, 'techayask/portfolio');
      setCaseForm((prev) => ({ ...prev, image: uploaded.url, imagePublicId: uploaded.publicId }));
      notify('Case cover uploaded to Cloudinary!');
    } catch (err) {
      alert(err.message);
    } finally {
      setCaseUploading(false);
    }
  };

  const saveCaseStudy = async (e) => {
    e.preventDefault();
    try {
      if (editingCaseId) {
        await apiRequest(`/api/admin/case-studies/${editingCaseId}`, {
          method: 'PATCH',
          body: caseForm,
        });
        setEditingCaseId(null);
        await syncAfterMutation('Case study updated live!');
      } else {
        await apiRequest('/api/admin/case-studies', { method: 'POST', body: caseForm });
        await syncAfterMutation('Case study published live!');
      }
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
        duration: '6 Weeks',
      });
    } catch (err) {
      alert(err.message);
    }
  };

  // Review handlers
  const saveReview = async (e) => {
    e.preventDefault();
    try {
      if (editingReviewId) {
        await apiRequest(`/api/admin/testimonials/${editingReviewId}`, {
          method: 'PATCH',
          body: reviewForm,
        });
        setEditingReviewId(null);
        await syncAfterMutation('Testimonial updated live!');
      } else {
        await apiRequest('/api/admin/testimonials', { method: 'POST', body: reviewForm });
        await syncAfterMutation('Testimonial published live!');
      }
      setReviewForm({
        name: '',
        role: '',
        company: '',
        location: 'India',
        projectType: 'Custom Software',
        quote: '',
        rating: 5,
      });
    } catch (err) {
      alert(err.message);
    }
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
  const activeNavItem = NAV_GROUPS.flatMap((g) => g.items).find((i) => i.id === tab);

  const SidebarContent = (
    <div className="flex h-full flex-col bg-[#0D0E10] border-r border-white/10 p-4 overflow-hidden">
      <div className="flex items-center justify-between px-2 pt-1 pb-5 shrink-0">
        <TechayaskLogo dark size="sm" />
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden rounded-lg p-1.5 text-zinc-400 hover:bg-white/10"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar space-y-5 pr-0.5">
        {NAV_GROUPS.map((group) => (
          <div key={group.title} className="space-y-1.5">
            <div className="px-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-zinc-500">
              {group.title}
            </div>
            {group.items.map((item) => {
              const active = tab === item.id;
              const badge = item.badgeKey ? stats[item.badgeKey] : 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? 'ta-lime-btn shadow-md shadow-[#5CE614]/20'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  {badge > 0 && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                        active ? 'bg-black text-[#65F31B]' : 'bg-[#5CE614]/20 text-[#65F31B]'
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="shrink-0 space-y-2 border-t border-white/10 pt-4 mt-4">
        <div className="rounded-xl bg-white/[0.03] px-3 py-2 text-[11px] text-zinc-400">
          <div className="truncate font-bold text-white">{user.email}</div>
          <div className="text-[10px] text-[#65F31B]">Cloudinary · MongoDB Connected</div>
        </div>
        <div className="flex gap-2">
          <Link
            href="/"
            className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/5 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Site
          </Link>
          <button
            type="button"
            onClick={logout}
            className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl border border-red-500/30 bg-red-500/10 py-2 text-xs font-semibold text-red-300 hover:bg-red-500/20 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" /> Logout
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-[100dvh] w-full overflow-hidden bg-[#0A0A0A] text-white flex">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-[#5CE614] bg-[#0A0A0A] px-4 py-3 text-xs font-bold text-[#65F31B] shadow-2xl">
          {toast}
        </div>
      )}

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 h-full">{SidebarContent}</aside>

      {/* Mobile Drawer Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden bg-black/75 backdrop-blur-sm">
          <div className="w-68 h-full">{SidebarContent}</div>
          <div className="flex-1" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 h-full flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="shrink-0 z-30 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0A0A0A]/95 px-4 sm:px-8 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden rounded-lg border border-white/15 p-2 text-zinc-300 hover:bg-white/10"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-extrabold text-white">
                {activeNavItem?.label || 'Workspace'}
              </h1>
              <p className="text-[11px] text-zinc-400">techAyask Enterprise CRM &amp; CMS</p>
            </div>
          </div>

          <button
            type="button"
            onClick={loadOverview}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-zinc-200 hover:border-[#5CE614] hover:text-[#65F31B] transition-colors cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${busy ? 'animate-spin' : ''}`} /> Sync
          </button>
        </header>

        {/* Active Module View */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {tab === 'overview' && <DashboardOverview data={data} onNavigate={setTab} />}

          {tab === 'leads' && (
            <LeadsCrm leads={data?.leads || []} onRefresh={syncAfterMutation} onNotify={notify} />
          )}

          {tab === 'projects' && (
            <ProjectsTracker
              projects={data?.projects || []}
              stats={stats}
              onRefresh={syncAfterMutation}
            />
          )}

          {/* CMS: TEAM */}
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
                      Cancel
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-[#5CE614] bg-black shrink-0">
                    {teamForm.image ? (
                      <img src={teamForm.image} alt="Preview" className="h-full w-full object-cover object-top" />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-[10px] text-zinc-500">
                        Photo
                      </div>
                    )}
                  </div>
                  <label className="flex-1 cursor-pointer">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#5CE614]/15 border border-[#5CE614]/40 px-3 py-2 text-xs font-bold text-[#65F31B] hover:bg-[#5CE614]/25">
                      <UploadCloud className="h-4 w-4" />
                      {teamUploading ? 'Uploading...' : 'Upload Photo (Cloudinary)'}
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
                    placeholder="Tag (Founder, CEO) *"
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
                  rows={2}
                  placeholder="Short 1–2 line Bio *"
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
                  className="w-full ta-lime-btn rounded-xl py-2.5 text-xs font-extrabold cursor-pointer"
                >
                  {editingTeamId ? 'Update Member Live' : 'Save Member Live'}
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
                        onClick={() => {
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
                        }}
                        className="rounded-lg border border-white/15 p-2 text-zinc-300 hover:border-[#5CE614] hover:text-[#65F31B] cursor-pointer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await apiRequest(`/api/admin/team/${m._id}`, { method: 'DELETE' });
                          await syncAfterMutation('Team member deleted.');
                        }}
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

          {/* CMS: SERVICES */}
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
                          timeline: '2 – 5 Weeks',
                          icon: 'Globe',
                        });
                      }}
                      className="text-xs text-zinc-400 hover:text-white cursor-pointer"
                    >
                      Cancel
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
                    placeholder="Timeline"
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
                  placeholder="Short Summary *"
                  value={serviceForm.shortDesc}
                  onChange={(e) => setServiceForm({ ...serviceForm, shortDesc: e.target.value })}
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                />
                <textarea
                  rows={3}
                  placeholder="Full Description"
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
                  className="w-full ta-lime-btn rounded-xl py-2.5 text-xs font-extrabold cursor-pointer"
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
                        onClick={() => {
                          setEditingServiceId(s._id);
                          setServiceForm({
                            title: s.title,
                            shortDesc: s.shortDesc,
                            description: s.description,
                            deliverables: (s.deliverables || []).join('\n'),
                            idealFor: s.idealFor || '',
                            timeline: s.timeline || '2 – 5 Weeks',
                            icon: s.icon || 'Globe',
                          });
                        }}
                        className="rounded-lg border border-white/15 p-2 text-zinc-300 hover:border-[#5CE614] hover:text-[#65F31B] cursor-pointer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await apiRequest(`/api/admin/services/${s._id}`, { method: 'DELETE' });
                          await syncAfterMutation('Service deleted.');
                        }}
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

          {/* CMS: CASE STUDIES (Create + Edit + Delete + Cloudinary) */}
          {tab === 'cases' && (
            <div className="grid gap-8 lg:grid-cols-12">
              <form
                onSubmit={saveCaseStudy}
                className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#121316] p-6 space-y-3 h-fit"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-white">
                    {editingCaseId ? 'Edit Case Study' : 'Publish Case Study'}
                  </h2>
                  {editingCaseId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCaseId(null);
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
                          duration: '6 Weeks',
                        });
                      }}
                      className="text-xs text-zinc-400 hover:text-white cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>

                <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#5CE614]/50 bg-white/[0.03] p-3 text-xs font-bold text-[#65F31B] cursor-pointer hover:bg-white/[0.06]">
                  <UploadCloud className="h-4 w-4" />
                  {caseUploading
                    ? 'Uploading Cover...'
                    : caseForm.image
                    ? 'Cover Uploaded ✓ (Click to Change)'
                    : 'Upload Cover Image (Cloudinary)'}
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
                  placeholder="Summary *"
                  value={caseForm.summary}
                  onChange={(e) => setCaseForm({ ...caseForm, summary: e.target.value })}
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                />
                <textarea
                  required
                  rows={2}
                  placeholder="Challenge *"
                  value={caseForm.challenge}
                  onChange={(e) => setCaseForm({ ...caseForm, challenge: e.target.value })}
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                />
                <textarea
                  required
                  rows={2}
                  placeholder="Solution *"
                  value={caseForm.solution}
                  onChange={(e) => setCaseForm({ ...caseForm, solution: e.target.value })}
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                />
                <button
                  type="submit"
                  className="w-full ta-lime-btn rounded-xl py-2.5 text-xs font-extrabold cursor-pointer"
                >
                  {editingCaseId ? 'Update Case Study' : 'Publish Case Study Live'}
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
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCaseId(cs._id);
                          setCaseForm({
                            title: cs.title,
                            client: cs.client,
                            industry: cs.industry,
                            category: cs.category,
                            summary: cs.summary,
                            challenge: cs.challenge,
                            solution: cs.solution,
                            image: cs.image || '',
                            imagePublicId: cs.imagePublicId || '',
                            duration: cs.duration || '6 Weeks',
                          });
                        }}
                        className="rounded-lg border border-white/15 p-2 text-zinc-300 hover:border-[#5CE614] hover:text-[#65F31B] cursor-pointer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await apiRequest(`/api/admin/case-studies/${cs._id}`, { method: 'DELETE' });
                          await syncAfterMutation('Case study removed.');
                        }}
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

          {/* CMS: TESTIMONIALS (Create + Edit + Delete) */}
          {tab === 'reviews' && (
            <div className="grid gap-8 lg:grid-cols-12">
              <form
                onSubmit={saveReview}
                className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#121316] p-6 space-y-3 h-fit"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-white">
                    {editingReviewId ? 'Edit Testimonial' : 'Add Testimonial'}
                  </h2>
                  {editingReviewId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingReviewId(null);
                        setReviewForm({
                          name: '',
                          role: '',
                          company: '',
                          location: 'India',
                          projectType: 'Custom Software',
                          quote: '',
                          rating: 5,
                        });
                      }}
                      className="text-xs text-zinc-400 hover:text-white cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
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
                  placeholder="Client Review Quote *"
                  value={reviewForm.quote}
                  onChange={(e) => setReviewForm({ ...reviewForm, quote: e.target.value })}
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white"
                />
                <button
                  type="submit"
                  className="w-full ta-lime-btn rounded-xl py-2.5 text-xs font-extrabold cursor-pointer"
                >
                  {editingReviewId ? 'Update Review' : 'Publish Review'}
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
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingReviewId(t._id);
                          setReviewForm({
                            name: t.name,
                            role: t.role,
                            company: t.company,
                            location: t.location || 'India',
                            projectType: t.projectType || 'Custom Software',
                            quote: t.quote,
                            rating: t.rating || 5,
                          });
                        }}
                        className="rounded-lg border border-white/15 p-2 text-zinc-300 hover:border-[#5CE614] hover:text-[#65F31B] cursor-pointer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await apiRequest(`/api/admin/testimonials/${t._id}`, { method: 'DELETE' });
                          await syncAfterMutation('Review deleted.');
                        }}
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

          {/* CMS: SETTINGS, CLOUDINARY & PASSWORD */}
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
                  className="ta-lime-btn rounded-xl px-5 py-2.5 text-xs font-extrabold cursor-pointer"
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
                    className="w-full rounded-xl border border-[#5CE614]/40 bg-[#5CE614]/15 py-2 text-xs font-bold text-[#65F31B] hover:bg-[#5CE614]/25 cursor-pointer"
                  >
                    Update Password
                  </button>
                </form>
              </div>
            </div>
          )}
          </div>
        </main>
      </div>
    </div>
  );
}
