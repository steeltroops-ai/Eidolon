'use client';

import { lazy, Suspense } from 'react';
import {
  Plus, X, ChevronRight,
  MessageCircle, Network, Calendar, TrendingUp, Grip
} from 'lucide-react';
import {
  THEME,
  INITIAL_NODES_DATA,
  INITIAL_EDGES,
  INITIAL_FEED,
  INITIAL_INTERESTS,
  INITIAL_FRIENDS,
  INITIAL_PROFILE
} from '@/constants';
import { getTypeColor } from '@/utils';
import {
  useNodes,
  useChat,
  useCapture,
  useProfile,
  useFeed,
  useNavigation,
  useNodeInspector,
  useQuickActions,
  useViewState
} from '@/hooks';
import { Sidebar, Header } from '@/components/layout';
import { ChatDrawer } from '@/components/chat';
import { QuickActionMenu, RecordingOverlay } from '@/components/ui';
import { EditProfileModal } from '@/components/profile';

const PulseView = lazy(() => import('@/components/feed').then(mod => ({ default: mod.PulseView })));
const LibraryView = lazy(() => import('@/components/library').then(mod => ({ default: mod.LibraryView })));
const GraphView = lazy(() => import('@/components/graph').then(mod => ({ default: mod.GraphView })));
const CaptureView = lazy(() => import('@/components/capture').then(mod => ({ default: mod.CaptureView })));
const InterestsView = lazy(() => import('@/components/interests').then(mod => ({ default: mod.InterestsView })));
const CommunityView = lazy(() => import('@/components/community').then(mod => ({ default: mod.CommunityView })));
const PersonaView = lazy(() => import('@/components/profile').then(mod => ({ default: mod.PersonaView })));

function LoadingFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-violet-500/20 border-t-violet-500 rounded-full animate-spin"></div>
        <p className="text-sm text-zinc-500 font-medium">Loading...</p>
      </div>
    </div>
  );
}

export default function App() {
  const nodesHook = useNodes(INITIAL_NODES_DATA);
  const chatHook = useChat();
  const captureHook = useCapture();
  const profileHook = useProfile(INITIAL_PROFILE);
  const feedHook = useFeed(INITIAL_FEED);
  const navigationHook = useNavigation();
  const inspectorHook = useNodeInspector();
  const quickActionsHook = useQuickActions();
  const viewStateHook = useViewState(INITIAL_INTERESTS, INITIAL_FRIENDS);
  const handleSendMessage = async () => {
    await chatHook.sendMessage(chatHook.inputQuery, nodesHook.nodes);
  };

  const handleSmartCapture = async () => {
    await captureHook.handleCapture((newNode) => {
      nodesHook.addNode(newNode);
      if (newNode.privacy === 'public') {
        const post = feedHook.createPostFromNode(newNode, profileHook.userProfile.name);
        feedHook.addPostToFeed(post);
      }
    });
  };

  const handleQuickAction = (action: string) => {
    navigationHook.closeQuickMenu();
    if (action === 'capture') {
      navigationHook.setActiveTab('capture');
    } else if (action === 'record') {
      quickActionsHook.startRecording();
    } else if (action === 'note') {
      quickActionsHook.openQuickNote();
    }
  };

  // Wrapper functions for type compatibility
  const handleTabChange = (tab: string) => {
    navigationHook.setActiveTab(tab as any);
  };

  const handleLibraryViewChange = (view: string) => {
    viewStateHook.setLibraryView(view as any);
  };

  return (
    <div className={`flex h-screen w-full ${THEME.bg} text-zinc-200 font-sans overflow-hidden selection:bg-violet-500/30 selection:text-white`}>
      <style>{`.custom-scrollbar::-webkit-scrollbar { width: 5px; height: 5px; } .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }`}</style>

      {/* SIDEBAR PLACEHOLDER FOR LAYOUT */}
      <div className="w-20 shrink-0 flex flex-col z-20 border-r border-white/5 bg-transparent"></div>

      {/* SIDEBAR COMPONENT */}
      <Sidebar
        activeTab={navigationHook.activeTab}
        onTabChange={handleTabChange}
        userProfile={profileHook.userProfile}
      />

      <main className="flex-1 relative flex flex-col overflow-hidden">
        <Header
          activeTab={navigationHook.activeTab}
          onNewSignal={() => captureHook.setShowCaptureModal(true)}
        />

        <div className="flex-1 overflow-hidden relative p-4 md:px-8 md:pb-8">

          {/* VIEW: PULSE (SOCIAL FEED) */}
          {navigationHook.activeTab === 'pulse' && (
            <Suspense fallback={<LoadingFallback />}>
              <PulseView
                feed={feedHook.feed}
                userProfile={profileHook.userProfile}
                onNavigateToCapture={() => navigationHook.setActiveTab('capture')}
                onSetCapturePrivacy={captureHook.setCapturePrivacy}
                onFork={(post) => feedHook.handleFork(post, nodesHook.addNode)}
              />
            </Suspense>
          )}

          {/* VIEW: LIBRARY */}
          {navigationHook.activeTab === 'library' && (
            <Suspense fallback={<LoadingFallback />}>
              <LibraryView
                filteredNodes={nodesHook.filteredNodes}
                librarySearch={nodesHook.librarySearch}
                setLibrarySearch={nodesHook.setLibrarySearch}
                libraryFilter={nodesHook.libraryFilter}
                setLibraryFilter={nodesHook.setLibraryFilter}
                uniqueTypes={nodesHook.uniqueTypes}
                libraryView={viewStateHook.libraryView}
                setLibraryView={handleLibraryViewChange}
                onNodeClick={inspectorHook.setSelectedNode}
              />
            </Suspense>
          )}

          {/* VIEW: GRAPH */}
          {navigationHook.activeTab === 'graph' && (
            <Suspense fallback={<LoadingFallback />}>
              <div className="w-full h-full relative flex flex-col">
                <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex bg-black/60 backdrop-blur-xl border border-white/10 rounded-full p-1 shadow-2xl">
                  {([{ id: 'force' as const, icon: Network, label: 'Force' }, { id: 'cluster' as const, icon: Grip, label: 'Clusters' }, { id: 'timeline' as const, icon: Calendar, label: 'Timeline' }, { id: 'relevance' as const, icon: TrendingUp, label: 'Relevance' }] as const).map(mode => (
                    <button key={mode.id} onClick={() => viewStateHook.setGraphLayout(mode.id)} className={`px-4 py-2 rounded-full flex items-center gap-2 text-xs font-medium transition-all ${viewStateHook.graphLayout === mode.id ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'}`}><mode.icon size={14} /><span className="hidden sm:block">{mode.label}</span></button>
                  ))}
                </div>
                <GraphView nodes={nodesHook.nodes} edges={INITIAL_EDGES} onNodeClick={inspectorHook.setSelectedNode} layoutMode={viewStateHook.graphLayout} />
              </div>
            </Suspense>
          )}

          {/* VIEW: CAPTURE */}
          {navigationHook.activeTab === 'capture' && (
            <Suspense fallback={<LoadingFallback />}>
              <CaptureView
                captureMode={captureHook.captureMode}
                setCaptureMode={captureHook.setCaptureMode}
                captureText={captureHook.captureText}
                setCaptureText={captureHook.setCaptureText}
                capturePrivacy={captureHook.capturePrivacy}
                setCapturePrivacy={captureHook.setCapturePrivacy}
                captureCategory={captureHook.captureCategory}
                setCaptureCategory={captureHook.setCaptureCategory}
                isCapturing={captureHook.isCapturing}
                isRecordingCapture={quickActionsHook.isRecordingCapture}
                setIsRecordingCapture={quickActionsHook.setIsRecordingCapture}
                onCapture={handleSmartCapture}
              />
            </Suspense>
          )}

          {/* VIEW: INTERESTS */}
          {navigationHook.activeTab === 'interests' && (
            <Suspense fallback={<LoadingFallback />}>
              <InterestsView interests={viewStateHook.interests} />
            </Suspense>
          )}

          {/* VIEW: COMMUNITY */}
          {navigationHook.activeTab === 'community' && (
            <Suspense fallback={<LoadingFallback />}>
              <CommunityView friends={viewStateHook.friends} />
            </Suspense>
          )}

          {/* VIEW: PERSONA */}
          {navigationHook.activeTab === 'persona' && (
            <Suspense fallback={<LoadingFallback />}>
              <PersonaView
                userProfile={profileHook.userProfile}
                onEditProfile={profileHook.openProfileEditor}
              />
            </Suspense>
          )}

          {/* INSPECTOR OVERLAY */}
          {inspectorHook.selectedNode && (
            <div className={`absolute right-4 top-4 bottom-4 w-[400px] rounded-2xl p-8 ${THEME.glassPanel} overflow-y-auto custom-scrollbar z-40 border border-white/10 bg-[#18181b]`}>
              <div className="flex justify-between items-start mb-6"><div className={`px-2 py-1 rounded text-[10px] uppercase font-bold tracking-wide text-zinc-900`} style={{ backgroundColor: getTypeColor(inspectorHook.selectedNode.type) }}>{inspectorHook.selectedNode.type}</div><button onClick={inspectorHook.closeInspector} className="text-zinc-500 hover:text-white"><X size={18} /></button></div>
              <h2 className="text-2xl font-bold text-white mb-2">{inspectorHook.selectedNode.label}</h2>
              <div className="space-y-8 mt-8"><div className="p-5 rounded-xl bg-zinc-900/50 border border-white/5"><p className="text-zinc-300 text-sm font-medium leading-relaxed">{inspectorHook.selectedNode.brief}</p></div><button onClick={inspectorHook.handleDeepDive} disabled={inspectorHook.isAnalyzingNode} className="w-full py-3 rounded-xl bg-white text-black font-bold text-sm hover:bg-zinc-200 transition-colors disabled:opacity-50">{inspectorHook.isAnalyzingNode ? 'Analyzing...' : 'Deep Analysis'}</button></div>
            </div>
          )}

        </div>

        {/* ACTION MENUS & OVERLAYS */}
        <QuickActionMenu isOpen={navigationHook.isQuickMenuOpen} onAction={handleQuickAction} />
        <RecordingOverlay isRecording={quickActionsHook.isRecording} onStop={() => quickActionsHook.handleStopRecording(nodesHook.addNode)} />

        {quickActionsHook.showQuickNoteInput && (
          <div className="absolute bottom-24 right-8 z-50 w-64 bg-zinc-900 border border-zinc-700 rounded-xl p-3 shadow-2xl">
            <textarea autoFocus placeholder="Type note..." className="w-full h-20 bg-transparent text-sm text-white outline-none resize-none mb-2" value={quickActionsHook.quickNote} onChange={(e) => quickActionsHook.setQuickNote(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); quickActionsHook.handleQuickNoteSubmit(nodesHook.addNode); } }} />
            <div className="flex justify-between items-center"><span className="text-[10px] text-zinc-500">Enter to save</span><button onClick={quickActionsHook.closeQuickNote} className="text-zinc-500 hover:text-white"><X size={12} /></button></div>
          </div>
        )}

        {/* UNIFIED ACTION DOCK (Bottom Right) */}
        <div className="absolute bottom-8 right-8 flex items-center gap-2 p-1.5 bg-[#18181b]/80 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl z-30">
          <button title="Actions" onClick={navigationHook.toggleQuickMenu} className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${navigationHook.isQuickMenuOpen ? 'bg-white text-black rotate-45' : `bg-gradient-to-br ${THEME.brandGradient} text-white hover:shadow-lg hover:shadow-violet-500/25`}`}><Plus size={24} /></button>
          <div className="w-px h-4 bg-white/10"></div>
          <button title="Eidolon Assistant" onClick={navigationHook.toggleChat} className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${navigationHook.isChatOpen ? 'bg-white text-black' : 'bg-transparent text-zinc-400 hover:text-white hover:bg-white/5'}`}>{navigationHook.isChatOpen ? <ChevronRight size={24} /> : <MessageCircle size={24} />}</button>
        </div>

        <ChatDrawer isOpen={navigationHook.isChatOpen} onClose={navigationHook.closeChat} chatHistory={chatHook.chatHistory} onSendMessage={handleSendMessage} isProcessing={chatHook.isProcessing} inputQuery={chatHook.inputQuery} setInputQuery={chatHook.setInputQuery} />

        {captureHook.showCaptureModal && (<div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"><div className={`w-full max-w-lg p-1 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10`}><div className="bg-[#09090b] rounded-[0.9rem] p-2"><input autoFocus type="text" placeholder="Input..." value={captureHook.captureText} onChange={(e) => captureHook.setCaptureText(e.target.value)} className="w-full bg-transparent p-4 text-lg text-white outline-none font-medium" onKeyDown={(e) => e.key === 'Enter' && handleSmartCapture()} /><div className="px-4 pb-2 flex justify-between items-center"><span className="text-[10px] text-zinc-500 font-mono">ENTER: PROCESS</span><button onClick={() => captureHook.setShowCaptureModal(false)} className="text-zinc-500 hover:text-white"><X size={16} /></button></div></div></div></div>)}

        {profileHook.isEditingProfile && <EditProfileModal userProfile={profileHook.userProfile} onClose={profileHook.closeProfileEditor} onSave={profileHook.handleSaveProfile} />}
      </main>
    </div>
  );
}