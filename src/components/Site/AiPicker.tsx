import {useEffect, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

/**
 * Set it up: choose your AI, and see the extra admin step (if any) and the steps for each user.
 * The steps follow "Connect your assistant" (/setup/connect-your-ai/), which stays the full page.
 */

export const SERVER = 'https://bifrost.origo.is/mcp';

export type Ai = {
  name: string;
  sub: string;
  usesUrl: boolean;
  who: string;
  admin?: {title: string; body: string; role: string};
  user: Array<{title: string; steps: string[]; note?: string}>;
};

export const ais: Record<string, Ai> = {
  claude: {
    name: 'Claude', sub: 'Web or desktop', usesUrl: true,
    who: 'Each user adds the connector. Team and Enterprise owners can add it once for everyone.',
    admin: {title: 'Allow custom connectors', body: 'Claude Team or Enterprise: the owner may first need to allow custom connectors, and can add Bifröst once for everyone.', role: 'Claude owner'},
    user: [
      {title: 'Add the connector', steps: ['In Claude, go to Customize, then Connectors.', 'Add a custom connector: give it a name and paste the server address.', 'Leave the detected options as they are and add it.'], note: 'Older Claude Desktop versions use Settings, then Connectors.'},
      {title: 'Sign in', steps: ['Choose Connect.', 'Sign in with the work account that has Business Central access, and accept.']},
      {title: 'Turn it on in a chat', steps: ['In a chat, turn the connector on from the + menu.', 'Approve tools when Claude asks. Start with "Allow once".']},
    ],
  },
  m365: {
    name: 'Microsoft 365 Copilot', sub: 'Cowork or Copilot Chat', usesUrl: false,
    who: 'An administrator publishes Bifröst once, then each user adds it. No server address is needed. The Copilot Chat agent is in pilot: ask Origo.',
    admin: {title: 'Publish Bifröst in Microsoft 365', body: 'A Microsoft 365 admin who can manage agents uploads the Bifröst agent package (.zip, do not unpack) under Agents, All agents, Add agent, chooses who gets it and reviews the permissions.', role: 'Microsoft 365 admin'},
    user: [
      {title: 'Add Bifröst', steps: ['Copilot Cowork: go to Plugins, then Cowork, search for Bifröst and install it.', 'Or Copilot Chat: go to Agents, then More agents, and add Bifröst.']},
      {title: 'Sign in', steps: ['In Cowork, choose Connect under Connections. In Copilot Chat, sign in on first use.', 'If you have several companies, pick one.']},
    ],
  },
  studio: {
    name: 'Copilot Studio', sub: 'Your own agents', usesUrl: true,
    who: 'The person building the agent adds Bifröst as an MCP server.',
    user: [
      {title: 'Add Bifröst to your agent', steps: ['In your agent, add an MCP server.', 'Paste the server address.']},
      {title: 'Sign in', steps: ['Sign in with your work account.', 'Test the agent with a question.']},
    ],
  },
  chatgpt: {
    name: 'ChatGPT', sub: 'Not yet in the store', usesUrl: true,
    who: 'Each user, if the ChatGPT workspace allows remote MCP servers or custom connectors.',
    admin: {title: 'Allow custom connectors', body: 'The ChatGPT workspace admin checks that remote MCP servers or custom connectors are allowed. It depends on your plan and settings.', role: 'ChatGPT admin'},
    user: [
      {title: 'Add the connector', steps: ['Add a custom connector or remote MCP server.', 'Paste the server address.'], note: 'Bifröst is not yet in the ChatGPT store.'},
      {title: 'Sign in and turn it on', steps: ['Sign in with your work account.', 'Turn the connector on in a chat and approve tools when asked.']},
    ],
  },
  other: {
    name: 'Other AI', sub: 'Grok and any MCP client', usesUrl: true,
    who: 'Any assistant that supports remote MCP servers, for example Grok if your setup supports it.',
    admin: {title: 'Check if an admin is needed', body: "Some assistants let users add MCP servers themselves, others need an administrator. See the assistant's own help.", role: 'Your AI admin'},
    user: [
      {title: 'Add the server', steps: ["In your assistant's settings, add a remote MCP server or custom connector.", 'Paste the server address.'], note: "Check your assistant's help for where this setting is."},
      {title: 'Sign in and approve', steps: ['Sign in with your work account.', 'Approve the tools when the assistant asks.']},
    ],
  },
};

const KEY = 'bifrost-setup-ai';

export default function AiPicker(): ReactNode {
  const [ai, setAi] = useState('claude');
  const [copied, setCopied] = useState('');
  useEffect(() => {
    try { const saved = localStorage.getItem(KEY); if (saved && ais[saved]) setAi(saved); } catch { /* storage may be off */ }
  }, []);
  const choose = (id: string) => {
    setAi(id);
    try { localStorage.setItem(KEY, id); } catch { /* storage may be off */ }
  };
  const copy = () => {
    navigator.clipboard?.writeText(SERVER).then(() => setCopied('Copied'), () => setCopied('Select and copy the address'));
  };
  const a = ais[ai];
  return (
    <div className={styles.part}>
      <div className={styles.aipick} role="radiogroup" aria-label="Your AI">
        {Object.entries(ais).map(([id, x]) => (
          <button key={id} type="button" role="radio" aria-checked={id === ai} className={id === ai ? styles.on : undefined} onClick={() => choose(id)}>
            {x.name}<small>{x.sub}</small>
          </button>
        ))}
      </div>
      <div className={styles.aiinfo}>
        <p><b>{a.name}:</b> {a.who}</p>
        {a.usesUrl && (
          <div className={styles.aiurl}>
            <span className={styles.small}>Server address</span>
            <code>{SERVER}</code>
            <button type="button" onClick={copy}>Copy</button>
            <span className={styles.small} aria-live="polite">{copied}</span>
          </div>
        )}
      </div>
      <div className={styles.aisteps}>
        {a.admin && (
          <div className={styles.aistep}>
            <b>Once for your company: {a.admin.title}</b>
            <p>{a.admin.body}</p>
            <span className={styles.who}>{a.admin.role}</span>
          </div>
        )}
        {a.user.map((u, i) => (
          <div key={u.title} className={styles.aistep}>
            <b>Each user, step {i + 1}: {u.title}</b>
            <ol>{u.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            {u.note && <p className={styles.small} style={{marginTop: 6}}>{u.note}</p>}
          </div>
        ))}
        <div className={styles.aistep}>
          <b>Each user, last step: Ask your first question</b>
          <p>Try "Who am I in Business Central?" The first business request may ask you to approve the session.</p>
        </div>
      </div>
      <p className={styles.small} style={{marginTop: 10}}>
        Full details: <Link to="/setup/pick-your-assistant/">Pick your assistant</Link> · <Link to="/setup/connect-your-ai/">Connect your assistant</Link> · <Link to="/setup/first-question/">Ask your first question</Link>
      </p>
    </div>
  );
}
