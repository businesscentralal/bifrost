import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {MARKETPLACE_URL} from './links';

/**
 * The whole setup guide (redesign 21.12.2026): Set it up is one page, and these steps are its content.
 * They replace the eight step pages under docs/setup/company and docs/setup/users, which now only send
 * old links here (to /setup/#<step id>). Facts with one owner page elsewhere (the trial size, the
 * posting gate list) are linked, not repeated.
 */
export type Frame = {title: string; body: ReactNode; img?: string; alt?: string};
export type Step = {id: string; title: string; summary: string; who: string[]; whoDetail: string; frames: Frame[]; ai?: boolean};

const g = (name: string) => `/img/guides/en-us/${name}`;
const s = (name: string) => `/img/setup/${name}`;
export const SERVER = 'https://bifrost.origo.is/mcp';
const AGENT_PACKAGE = 'https://origopublic.blob.core.windows.net/bifrost/appPackage_Bifrost_Copilot-20261119.zip';

const approvalNote: Frame = {
  title: 'If your first request needs approval',
  body: <>Your company may approve each new assistant once in Business Central. That is a separate step from signing in and allowing tools: follow <Link to="/foundation/session-approval/">Approve your assistant's session</Link>, or send the approval link to your administrator.</>,
};

export const companySteps: Step[] = [
  {
    id: 'get-the-app', title: 'Get the app',
    summary: 'Install Bifröst Foundation and the apps you need from AppSource, first in a sandbox.',
    who: ['BC admin'], whoDetail: 'A Business Central user with D365 EXTENSION MGT or SUPER, or your partner.',
    frames: [
      {title: 'Choose the apps', body: <>Bifröst Foundation is always needed: it is the gate every call goes through, and it already brings the standard Business Central capabilities. Other Bifröst apps each add operations of their own; install only the ones you need. <Link to="/apps/">Which apps do I need?</Link></>},
      {title: 'Install from AppSource', body: <>Install Bifröst Foundation from <a href={MARKETPLACE_URL}>Microsoft Marketplace (AppSource)</a>, or in Business Central: open <b>Extension Management</b>, choose <b>AppSource Gallery</b>, search for <i>Bifrost</i> and choose <b>Bifrost Foundation</b>; the publisher is Origo. The other apps are found the same way. <Link to="/apps/">Apps built on Bifröst</Link> lists every app with its AppSource link, latest version and release notes.</>},
      {title: 'Foundation comes first', body: <>Every app depends on Foundation, so Business Central installs Foundation first. Each environment, sandbox and production, gets the apps installed separately. For production you need a license: see <Link to="/price/">Pricing</Link>.</>},
    ],
  },
  {
    id: 'business-central', title: 'Set up Business Central',
    summary: 'Run the setup wizard once per company, give people and apps permission, and decide which tools may act for a user.',
    who: ['BC admin', 'Accepts the terms'], whoDetail: 'A Business Central administrator (SUPER for outbound HTTP, SECURITY or SUPER for permissions), and someone entitled to accept terms for the company.',
    frames: [
      {title: 'Open Bifrost Setup', img: g('tell-me.png'), alt: 'Tell me finds Bifrost Setup', body: <>Choose the search icon (<i>Tell me</i>) and type <i>Bifrost Setup</i>. In Business Central the Bifröst pages are spelled without the ö: <i>Bifrost Setup</i>, <i>Bifrost Messages</i> and so on.</>},
      {title: 'Start the setup wizard', img: g('setup-first-run.png'), alt: 'Bifrost Setup before the wizard has run', body: <>The first time, a notification says the license agreement has not been approved for the company. Choose <b>Start setup wizard</b>. It covers every Bifröst app you have installed. Every company runs it once: until it is finished, Bifröst refuses calls for that company. The agreement is approved only when you choose <b>Finish</b>, so you can go back and forth.</>},
      {title: 'Wizard step 1: accept the agreement', img: g('wizard-1.png'), alt: 'Step 1 of the wizard, with the agreement accepted', body: <>The page shows the one-way hash of your Microsoft Entra tenant ID that Origo stores for licensing, and what else is stored: configuration and usage counts, never your messages or business data. Read the agreement and turn on <b>I accept the End-User License Agreement</b>. This accepts the <Link to="/licensing/eula/">Terms of Use</Link> for the company; see also <Link to="/licensing/privacy/">Privacy</Link>.</>},
      {title: 'Wizard step 2: outbound HTTP', img: g('wizard-2.png'), alt: 'Step 2: outbound HTTP for each Bifröst app', body: <>Choose <b>Enable HTTP for all apps</b>; <b>Next</b> stays unavailable until it is on for every app. This needs SUPER, or write permission on NAV App Setting. The wizard then goes straight to step 4; enter credentials on <b>Setup › Secrets</b> in Bifrost Setup, online and on-premises.</>},
      {title: 'Wizard step 4: licensing', img: g('wizard-4.png'), alt: 'Step 4: the trial', body: <>Online, a production company on the Trial license type gets a trial of 1,000 user messages and 1,000 app registration messages, once per Microsoft Entra tenant; <b>Status</b> says whether it is already active. On Subscription there is no trial to activate. On-premises, the trial is 90 days or 1,000 messages in total, whichever comes first, shared by every company in the environment: see <Link to="/licensing/license-types/#on-premises-installations">On-premises installations</Link>. In a sandbox the step is called <b>Sandbox Licensing</b>. Step 5 gives the server address and the consent link for the next setup step: you can finish first and send the link to your Entra administrator.</>},
      {title: 'Wizard step 6: finish', img: g('setup-after-wizard.png'), alt: 'Bifrost Setup after the wizard', body: <>Choose <b>Finish</b>. Bifrost Setup no longer shows the notification, and the <b>License</b> pane shows the license type and the messages left. <b>Default Language Code</b> is marked as required, but Bifröst works without it: empty means the company's language.</>},
      {title: 'Find your way around Bifrost Setup', img: g('menu-setup.png'), alt: 'The Setup group', body: <>The action bar groups: <b>Messages</b> (Bifrost Messages and the Request Log), <b>Setup</b> (User Setup, Field Access, Field Sensitivities, ChangeLog Guard Exceptions, Change Log Setup, Retention Policies, Secrets), <b>Licensing</b> (Setup Wizard, Sync, Connection Status, Revoke EULA Approval), <b>Connectors</b> and <b>Apps</b>.</>},
      {title: 'Give people and apps permission', body: <>People use Bifröst as themselves; an integration uses it as a Microsoft Entra application. Both get their permissions on <b>Users</b> or <b>Microsoft Entra Applications</b>. A typical user needs <code>BIFROST API ori</code>, their ordinary permissions for the data they work with, and a <b>posting gate</b> for each ledger they post to through Bifröst, for example <code>BIFROST GL Post ori</code> for sales and purchase documents. Every set and gate: <Link to="/documentation/end-customers/permissions/">Permission sets and gates</Link>.</>},
      {title: 'Decide which tools may act for a user', img: g('user-setup-card.png'), alt: "A user's Bifröst setup", body: <>In <b>Bifrost User Setup</b>, each user's <b>Approval Type</b> decides whether new assistants are accepted automatically (the default) or approved first. Requiring approval is safer when people may connect assistants you have not chosen. Here you can also set a <b>User Monthly Message Quota</b>. See <Link to="/foundation/session-approval/">Approve your assistant's session</Link>.</>},
    ],
  },
  {
    id: 'consent', title: 'Consent once',
    summary: 'Give the Bifröst MCP server consent once in Microsoft Entra ID, for your whole organisation.',
    who: ['Entra admin'], whoDetail: 'A Global Administrator or Application Administrator in Microsoft Entra ID, once for the whole organisation, after step 2.',
    frames: [
      {title: 'What you get from the wizard', img: s('wizard-5-mcp.png'), alt: 'Step 5 of the wizard: the MCP server address, the authorization page and the connector stores', body: <>Assistants connect through <b>MCP</b>, and Origo runs the Bifröst MCP server: you install nothing. Step 5 of the setup wizard gives the <b>server address</b> (your users need it), the consent link <b>Open Authorization Page</b> for the <i>Origo Bifrost</i> enterprise application, and links to the connector in the assistants' stores. If step 5 shows no address or link, contact your Business Central partner.</>},
      {title: 'What the consent grants', body: <>Tenant-wide admin consent for one enterprise application, <i>Origo Bifrost</i>. It lets the MCP server sign your users in and call Business Central on each user's behalf; it has no access of its own and gives nobody access by itself. Entra shows the exact permissions before you accept; see Microsoft's <a href="https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent">Grant tenant-wide admin consent</a>. The server passes requests and answers through: <Link to="/licensing/privacy/">Privacy</Link>.</>},
      {title: 'Give the consent', body: <>The Entra administrator opens the consent link once, reviews the permissions and accepts. From then on the MCP server can sign your users in.</>},
      {title: 'Check that it worked', body: <>In the <a href="https://entra.microsoft.com">Microsoft Entra admin center</a>, <b>Enterprise applications</b> lists <i>Origo Bifrost</i>. A user who connects an assistant and asks <i>"Who am I in Business Central?"</i> sees their companies; if none appear, the consent is missing.</>},
      {title: 'Find it again, or withdraw it', img: g('menu-connectors.png'), alt: 'The Connectors group', body: <>Open the wizard again from <b>Licensing › Setup Wizard</b> and go to step 5 (close it with <b>X</b>); the <b>Connectors</b> group opens the connector in each store. To withdraw: in <b>Enterprise applications</b> open <i>Origo Bifrost</i>, then <b>Properties</b>, and set <b>Enabled for users to sign-in?</b> to <b>No</b>, or choose <b>Delete</b>. Integrations that call Bifröst with their own Entra application are not affected.</>},
    ],
  },
  {
    id: 'data-setup', title: 'Set up your data',
    summary: 'Choose which fields agents should not get, go through the setup page, and set how long logs are kept.',
    who: ['BC admin', 'Data owner'], whoDetail: 'The Business Central administrator, with whoever owns the data. Each setting takes a minute; what to weigh first is in For administrators.',
    frames: [
      {title: 'Restrict fields agents should not get', img: g('field-access-overview.png'), alt: 'Bifrost Field Access Overview', body: <>On <b>Bifrost Setup</b>, choose <b>Setup › Field Access</b>, then <b>New for User...</b> to add rows for a user or Entra application. <Link to="/documentation/end-customers/data-access/#field-access">Which kind of row to choose</Link>.</>},
      {title: 'Go through the setup page', img: g('setup-general.png'), alt: 'The General section of Bifrost Setup', body: <>Every field is described in <Link to="/help/foundation/bifrost-setup/">Bifrost Setup</Link>. Decide the <b>ChangeLog Write Guard</b> deliberately, together with <b>Setup › Change Log Setup</b>: <Link to="/documentation/end-customers/data-access/#the-changelog-write-guard">The ChangeLog Write Guard</Link>.</>},
      {title: 'Set how long logs are kept', img: g('retention-policies.png'), alt: 'Retention Policies', body: <>Open <b>Setup › Retention Policies</b> and set a period for the Bifröst logs, starting with <b>Bifrost Messages</b>. Before you choose: <Link to="/documentation/end-customers/administrators/#logs-and-retention">Logs and retention</Link>.</>},
    ],
  },
  {
    id: 'first-call', title: 'Check it and invite your users',
    summary: 'Check the setup with one question, then send your users their part of the setup.',
    who: ['BC admin'], whoDetail: 'The Business Central administrator.',
    frames: [
      {title: 'Check the setup', body: <>Bifrost Setup opens without a setup notification, and every caller has the permissions from step 2, with only the posting gates it needs.</>},
      {title: 'Connect yourself first', body: <>Go through <b>For each user</b> below as the first user, and ask <i>"Who am I in Business Central?"</i>. The call appears on <b>Bifrost Messages</b>, with you as the caller. Then <Link to="/try-it-out/">try something real</Link>, from a simple question to a change you preview first.</>},
      {title: 'Invite your users', body: <>Send each user which assistant your company uses and the <b>MCP server address</b>; the link to this page; the <b>Connection Prompt</b> from Bifrost Setup (<i>Environment</i> section) for each company they work in, since users with only <code>BIFROST API ori</code> may not open Bifrost Setup; and <Link to="/documentation/end-customers/users/">Using Bifröst</Link>.</>},
      {title: 'Start small', body: <>Invite a few users first, with <code>BIFROST API ori</code> only, so the assistant can answer and prepare but not post. Look at <b>Bifrost Messages</b> after a week, then give posting gates to the few who should post, and invite the rest. From here on: <Link to="/documentation/end-customers/administrators/">For administrators</Link>.</>},
    ],
  },
];

/** Admin steps for an assistant, done once (only where the assistant needs one). */
export const adminFrames: Record<string, Frame[]> = {
  claude: [
    {title: 'Allow custom connectors', body: <>In a Claude Team or Enterprise organisation, an owner may first need to allow custom connectors, and can then add Bifröst once for everyone, following the user steps below.</>},
  ],
  m365: [
    {title: 'Download the agent package', body: <>During the pilot the agent is a <code>.zip</code> file. <a href={AGENT_PACKAGE}>Download the agent package</a> and keep it as it is: don't unpack it. Your organisation must have given its consent (step 3).</>},
    {title: 'Upload it', img: s('copilot-add-agent.png'), alt: 'Add agent in the list of all agents in the Microsoft 365 admin center', body: <>In the Microsoft 365 admin center, open <b>Agents › All agents</b>, choose <b>Add agent</b> and upload the <code>.zip</code> file.</>},
    {title: 'Choose who gets it', img: s('copilot-publish-to-users.png'), alt: 'Publish agent to selected users', body: <>Under <b>Publish</b>, choose <b>All users</b> or <b>Specific users/groups</b>, for example the people with a Business Central user. Under <b>Install (optional)</b>, <b>None</b> lets each user add it; choose users or groups to pre-install it.</>},
    {title: 'Review and finish', body: <>Go through <b>Security policy</b> and <b>Accept permissions</b>, then <b>Review &amp; finish</b>. The agent signs each user in as themselves. It can take a while before it shows up for users.</>},
  ],
  chatgpt: [
    {title: 'Allow custom connectors', body: <>Whether users can add a remote MCP server or custom connector depends on your ChatGPT plan and your organisation's settings; the workspace administrator decides.</>},
  ],
  other: [
    {title: 'Check if an admin is needed', body: <>Some assistants let users add MCP servers themselves, others need an administrator. See the assistant's own help.</>},
  ],
};

/** Connecting each assistant (the user's step 2), keyed like the AI picker. */
export const connectFrames: Record<string, Frame[]> = {
  claude: [
    {title: 'Add the connector', body: <>In Claude, on the web or in <a href="https://claude.ai/download">Claude Desktop</a>, open <b>Customize › Connectors</b> (older desktop versions: <b>Settings › Connectors</b>), choose <b>+ Add</b>, then <b>Add custom connector</b>. Name it <b>Bifröst Origo</b> and paste the server address. Leave the options marked <i>Detected</i> as they are: they mean each person signs in as themselves, with no client ID or secret; if they are not detected, check the address.</>},
    {title: 'Sign in', img: s('claude-connector.png'), alt: "Claude's list of connectors, with Bifröst Origo connected", body: <>Choose <b>Connect</b> and sign in with the account that has Business Central access. Microsoft shows what the connector asks for; choose <b>Accept</b>. Leave <i>Consent on behalf of your organization</i> alone unless you are the administrator. It is connected when it shows <b>Disconnect</b>.</>},
    {title: 'Turn it on in a chat', img: s('claude-connector-in-chat.png'), alt: 'Switching Bifröst Origo on for a chat', body: <>Choose <b>+</b>, then <b>Connectors</b>, and make sure Bifröst Origo is switched on.</>},
    {title: 'Approve its tools', img: s('claude-allow-tool.png'), alt: 'Claude asks before it uses a Bifröst tool for the first time', body: <>The first time Claude wants to use a Bifröst tool, it asks. <b>Allow once</b> lets you check each call; <b>Always allow</b> stops asking for that tool. Start with <b>Allow once</b>.</>},
    approvalNote,
  ],
  m365: [
    {title: 'Plugin in Copilot Cowork', img: s('copilot-cowork-plugins.png'), alt: 'Plugins in Microsoft 365 Copilot, on the Cowork tab, with the search box', body: <>In Microsoft 365 Copilot, open <b>Plugins</b>, choose <b>Cowork</b>, search for <i>Bifröst</i> and install it.</>},
    {title: 'Connect the plugin', img: s('copilot-cowork-connect.png'), alt: 'The Bifröst plugin in Copilot Cowork, with Connect under Connections', body: <>Once installed, Bifröst shows <i>Not connected</i> under <b>Connections</b>: choose <b>Connect</b>. It can't reach Business Central until it is connected.</>},
    {title: 'Or the agent in Copilot Chat', img: s('copilot-more-agents.png'), alt: 'The Agents menu in Microsoft 365 Copilot, with More agents', body: <>Open <b>Agents › More agents</b> and add <b>Bifröst</b> (if it was pre-installed, it is already there). Ask a question or pick a starter; the first time, sign in with your work account. If you can use several companies, Bifröst asks which one. If sign-in or the company list fails, ask your administrator. No server address is needed here.</>},
    approvalNote,
  ],
  studio: [
    {title: 'Add Bifröst to your agent', body: <>In Copilot Studio, add Bifröst to the agent you build as an MCP server, with the server address, and sign in with your work account.</>},
    approvalNote,
  ],
  chatgpt: [
    {title: 'Add it as a remote MCP server', body: <>The Bifröst connector is not in OpenAI's store yet; the <b>OpenAI ChatGPT</b> action on Bifrost Setup opens the store without it. Until then, if your workspace allows it, add the server address as a remote MCP server or custom connector, sign in with your work account, turn it on in a chat and approve its tools.</>},
    approvalNote,
  ],
  other: [
    {title: 'Add the server', body: <>In your assistant's settings, add the server address as a remote MCP server or custom connector; its own help says where. Then the same pattern as Claude: sign in with your work account, turn it on, approve its tools. Changes to how Bifröst works with assistants: <Link to="/mcp/release-notes/">MCP release notes</Link>.</>},
    approvalNote,
  ],
};

export const pickFrames = (name: string, usesUrl: boolean): Frame[] => [
  {title: 'What you need first', body: <>An account with {name}, and in a company workspace, permission to add a connector; some companies let only the workspace owner add connectors. Your Business Central user, with the Bifröst permissions your administrator gave you: the assistant works as you, within the limits your administrator sets.{usesUrl ? ' And the server address, which you paste in when you add the connector.' : ''}</>},
  {title: 'Two things to know', body: <>The assistant needs its own license from its provider, as it does today. And what it reads from Business Central goes to that provider, under your company's agreement with it: <Link to="/documentation/how-it-works/#where-your-data-goes">Where your data goes</Link>.</>},
];

export const firstQuestionFrames: Frame[] = [
  {title: 'Tell the assistant where to work', body: <>Paste the <b>Connection Prompt</b> your administrator sent you, so the assistant knows the tenant, environment and company. If you can open Bifrost Setup, copy it from its <i>Environment</i> section. Each company has its own prompt; to switch, paste the other one, or ask the assistant to list your companies.</>},
  {title: 'Ask who you are', img: s('claude-answer-whoami.png'), alt: 'The answer to "Who am I in Business Central?" in Claude', body: <>Ask <i>"Who am I in Business Central?"</i>. The first time, the assistant asks before it uses a Bifröst tool: choose <b>Allow once</b>. The answer should name your own user and the company you meant. If it is your production environment, be careful with anything that changes data.</>},
  {title: 'If the answer is not right', body: <ul style={{margin: 0, paddingLeft: 18}}>
    <li><b>Wrong company:</b> ask the assistant to switch company.</li>
    <li><b>Wrong user:</b> stop, and tell your administrator.</li>
    <li><b>No Business Central tools:</b> the connector is not switched on in this chat.</li>
    <li><b>An approval link:</b> open it, or send it to your administrator; see <Link to="/documentation/end-customers/users/#approving-a-new-assistant">Approving a new assistant</Link>.</li>
    <li><b>No environments or companies:</b> the consent for your organisation is missing.</li>
    <li><b>Calls refused for the company:</b> the setup wizard is not finished there.</li>
  </ul>},
  {title: 'What next', body: <><Link to="/documentation/end-customers/users/">Using Bifröst</Link>: what you can ask, what it will not do, and what to do when it says no. You are working in your company's real data: say <i>"show me first"</i> before anything that changes it.</>},
];
