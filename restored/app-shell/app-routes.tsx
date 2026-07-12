// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js (f$/p$).
// Semantic application route registry and the standard desktop shell outlet.
import { lazy, Suspense, type ComponentType, type ReactElement } from "react";
import { Navigate, Route, Routes, useOutlet } from "../vendor/react-router";
import { AppOnboardingRedirectGate } from "./app-onboarding-redirect-gate";
import { AppShell } from "./app-shell";
import { SidebarFooter } from "../sidebar/sidebar-footer";
import { preferredSettingsSectionOrder } from "../settings/settings-page-current/navigation-groups";
import { AppPreloader } from "../ui/app-preloader";

function lazyNamed(
  loader: () => Promise<Record<string, unknown>>,
  exportName: string,
) {
  return lazy(async () => {
    const module = await loader();
    return { default: module[exportName] as ComponentType };
  });
}

const AvatarOverlayPage = lazyNamed(
  () => import("../features/avatar-overlay-featuregate-page"),
  "AvatarOverlayFeatureGatePage",
);
const LoginPage = lazyNamed(
  () => import("../routes/login-route"),
  "LoginRoute",
);
const WelcomePage = lazyNamed(
  () => import("../onboarding/page"),
  "OnboardingPage",
);
const SelectWorkspacePage = lazyNamed(
  () => import("../workspace/select-workspace-page"),
  "SelectWorkspacePage",
);
const EditorDiffPage = lazyNamed(
  () => import("../review/editor-diff-page"),
  "EditorDiffPage",
);
const PlanSummaryPage = lazyNamed(
  () => import("../routes/plan-summary-page"),
  "PlanSummaryPage",
);
const HomePage = lazyNamed(
  () => import("../home/home-page/home-new-chat-page"),
  "HomeNewChatPage",
);
const NewThreadPanelPage = lazyNamed(
  () => import("../routes/new-thread-panel-page"),
  "NewThreadPanelPage",
);
const FirstRunPage = lazyNamed(
  () => import("../routes/first-run"),
  "FirstRunPage",
);
const McpCapabilityViewPage = lazyNamed(
  () => import("../routes/mcp-capability-view-page"),
  "McpCapabilityViewPage",
);
const LocalConversationPage = lazyNamed(
  () => import("../conversations/local-conversation-page"),
  "LocalConversationPage",
);
const RemoteConversationPage = lazyNamed(
  () => import("../conversations/remote-conversation-page"),
  "RemoteConversationPage",
);
const AutomationsPage = lazyNamed(
  () => import("../automations/automations-page-current"),
  "AutomationsPage",
);
const ConnectorOAuthCallbackPage = lazyNamed(
  () => import("../routes/app-connect-oauth-callback-page"),
  "AppConnectOAuthCallbackPage",
);
const PullRequestsPage = lazyNamed(
  () => import("../review/pull-requests-page"),
  "PullRequestsPage",
);
const AppgenLibraryPage = lazyNamed(
  () => import("../appgen/library-page"),
  "AppgenLibraryPage",
);
const AppgenPage = lazyNamed(
  () => import("../appgen/appgen-page"),
  "AppgenPage",
);
const AppgenAnalyticsPage = lazyNamed(
  () => import("../appgen/analytics-page"),
  "AppgenAnalyticsPage",
);
const AppgenSettingsPage = lazyNamed(
  () => import("../appgen/settings-page"),
  "AppgenSettingsPage",
);
const SkillsPage = lazyNamed(
  () => import("../settings/skills-page"),
  "SkillsPage",
);
const CodexMobilePage = lazyNamed(
  () => import("../codex-mobile/page"),
  "CodexMobilePage",
);
const RemoteConnectionsPage = lazyNamed(
  () => import("../remote/remote-connections-page"),
  "RemoteConnectionsPage",
);
const ProjectsPage = lazyNamed(
  () => import("../projects/projects-index-page"),
  "ProjectsIndexPage",
);
const SettingsPage = lazyNamed(
  () => import("../settings/settings-page-current"),
  "SettingsPage",
);
const OpenSourceLicensesPage = lazyNamed(
  () => import("../settings/open-source-licenses-page"),
  "OpenSourceLicensesPage",
);
const PricingPlanPage = lazyNamed(
  () => import("../settings/pricing-plan-page"),
  "PricingPlanPage",
);
const GlobalDictationPage = lazyNamed(
  () => import("../features/global-dictation-page"),
  "GlobalDictationPage",
);
const DebugWindowPage = lazyNamed(
  () => import("../debug/debug-window-page"),
  "DebugWindowPage",
);
const CheckoutWebviewPage = lazyNamed(
  () => import("../routes/checkout-webview-page"),
  "CheckoutWebviewPage",
);
const QuickChatWindowPage = lazyNamed(
  () => import("../quick-chat/window-page"),
  "QuickChatWindowPage",
);
const ChatGptConversationPage = lazyNamed(
  () => import("../routes/chatgpt-conversation-page-adapter"),
  "ChatGptConversationPage",
);
const HotkeyWindowHomePage = lazyNamed(
  () => import("../hotkey-window/home-page"),
  "HotkeyWindowHomePage",
);
const HotkeyWindowNewThreadPage = lazyNamed(
  () => import("../hotkey-window/new-thread-page"),
  "HotkeyWindowNewThreadPage",
);
const HotkeyWindowThreadPage = lazyNamed(
  () => import("../hotkey-window/thread-page"),
  "HotkeyWindowThreadPage",
);

function StandardAppShellRoute(): ReactElement {
  const outlet = useOutlet();
  return (
    <AppShell.Root>
      <AppShell.LeftPanel>
        <SidebarFooter desktopNavItemsEnabled />
      </AppShell.LeftPanel>
      <AppShell.BottomPanel />
      <AppShell.RightPanel />
      <AppShell.Content>{outlet}</AppShell.Content>
    </AppShell.Root>
  );
}

function RouteFallback() {
  return <AppPreloader debugName="AppRoutes" />;
}

export function AppRoutes(): ReactElement {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/avatar-overlay" element={<AvatarOverlayPage />} />
        <Route element={<AppOnboardingRedirectGate />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/welcome" element={<WelcomePage />} />
          <Route path="/select-workspace" element={<SelectWorkspacePage />} />
          <Route path="/diff" element={<EditorDiffPage />} />
          <Route path="/plan-summary" element={<PlanSummaryPage />} />
          <Route path="/pricing-plan" element={<PricingPlanPage />} />
          <Route path="/global-dictation" element={<GlobalDictationPage />} />
          <Route path="/debug" element={<DebugWindowPage />} />
          <Route path="/checkout/web" element={<CheckoutWebviewPage />} />
          <Route
            path="/work/conversation/:conversationId"
            element={<ChatGptConversationPage />}
          />
          <Route
            path="/chatgpt/quick-chat-prewarm"
            element={<QuickChatWindowPage />}
          />
          <Route
            path="/chatgpt/quick-chat/:conversationId"
            element={<QuickChatWindowPage />}
          />

          <Route path="/settings" element={<SettingsPage />} />
          {[
            ...preferredSettingsSectionOrder,
            "computer-use/google-chrome",
            "browser-use/extensions",
            "browser-use/downloads",
            "browser-use/history",
            "browser-use/contact-info",
            "browser-use/passwords",
            "browser-use/site-settings/*",
            "connections/:connectionsTab/:connectionsAction",
            "connections/:connectionsTab",
            "cloud-environments/*",
          ].map((settingsPath) => (
            <Route
              key={settingsPath}
              path={`/settings/${settingsPath}`}
              element={<SettingsPage />}
            />
          ))}
          <Route path="/settings/*" element={<SettingsPage />} />
          <Route
            path="/settings/open-source-licenses"
            element={<OpenSourceLicensesPage />}
          />
          <Route path="/pull-requests" element={<PullRequestsPage />} />
          <Route
            path="/pull-requests/:githubHost/:owner/:repository/:pullRequestNumber"
            element={<PullRequestsPage />}
          />
          <Route path="/pull-requests/*" element={<PullRequestsPage />} />
          <Route path="/library" element={<AppgenLibraryPage />} />
          <Route path="/library/*" element={<AppgenLibraryPage />} />
          <Route path="/sites" element={<AppgenLibraryPage />} />
          <Route
            path="/sites/library"
            element={<Navigate to="/library" replace />}
          />
          <Route path="/sites/:projectId" element={<AppgenPage />} />
          <Route
            path="/sites/:projectId/analytics"
            element={<AppgenAnalyticsPage />}
          />
          <Route
            path="/sites/:projectId/analytics/events"
            element={<AppgenAnalyticsPage />}
          />
          <Route
            path="/sites/:projectId/analytics/*"
            element={<AppgenAnalyticsPage />}
          />
          <Route
            path="/sites/:projectId/settings"
            element={<AppgenSettingsPage />}
          />

          <Route element={<StandardAppShellRoute />}>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/local/:conversationId"
              element={<LocalConversationPage />}
            />
            <Route
              path="/remote/:taskId"
              element={<RemoteConversationPage />}
            />
            <Route
              path="/extension/panel/new"
              element={<NewThreadPanelPage />}
            />
            <Route path="/first-run" element={<FirstRunPage />} />
            <Route
              path="/mcp-app/:server/:toolName"
              element={<McpCapabilityViewPage />}
            />
            <Route path="/automations" element={<AutomationsPage />} />
            <Route
              path="/inbox"
              element={<Navigate to="/automations" replace />}
            />
            <Route
              path="/connector/oauth_callback"
              element={<ConnectorOAuthCallbackPage />}
            />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/skills/manage" element={<SkillsPage />} />
            <Route path="/skills/plugins/:pluginId" element={<SkillsPage />} />
            <Route
              path="/skills/manage/plugins/:pluginId"
              element={<SkillsPage />}
            />
            <Route path="/skills/*" element={<SkillsPage />} />
            <Route path="/plugins" element={<SkillsPage />} />
            <Route path="/plugins/*" element={<SkillsPage />} />
            <Route path="/codex-mobile" element={<CodexMobilePage />} />
            <Route
              path="/remote-connections"
              element={<RemoteConnectionsPage />}
            />
            <Route path="/projects" element={<ProjectsPage />} />
          </Route>

          <Route path="/hotkey-window" element={<HotkeyWindowHomePage />} />
          <Route
            path="/hotkey-window/new-thread"
            element={<HotkeyWindowNewThreadPage />}
          />
          <Route
            path="/hotkey-window/thread/:conversationId"
            element={<HotkeyWindowThreadPage />}
          />
          <Route
            path="/hotkey-window/remote/:taskId"
            element={<RemoteConversationPage />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
