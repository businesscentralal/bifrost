import {useEffect, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useT} from './lang';

/**
 * The eight setup step pages are now steps on /setup/ (redesign 21.12.2026). Each page keeps its
 * address, because Business Central, the setup wizard and other pages link to it, and sends the
 * reader to its step: /setup/connect-your-ai/#microsoft-copilot -> /setup/?ai=m365#connect-your-ai.
 */
const aiByAnchor: Record<string, string> = {
  claude: 'claude', 'claude-steps': 'claude',
  'microsoft-copilot': 'm365', 'copilot-user': 'm365', 'copilot-cowork': 'm365', 'copilot-chat-agent': 'm365', 'copilot-administrator': 'm365', 'copilot-admin-steps': 'm365',
  chatgpt: 'chatgpt', 'other-assistants': 'other',
};

export default function SetupRedirect({step}: {step: string}): ReactNode {
  const t = useT();
  const setup = useBaseUrl('/setup/');
  useEffect(() => {
    const anchor = window.location.hash.slice(1);
    const ai = aiByAnchor[anchor];
    const target = anchor.startsWith('copilot-admin') ? 'assistant-admin' : step;
    window.location.replace(`${setup}${ai ? `?ai=${ai}` : ''}#${target}`);
  }, [setup, step]);
  return <p>{t('This step is now part of', 'Þetta skref er nú hluti af')} <Link to={`/setup/#${step}`}>{t('Set it up', 'Uppsetningu')}</Link>.</p>;
}
