# Bifrost Orchestrator — CONFIRMED

**CONFIRMED — Gunnar, 12 December 2026. Published on the setup help page by this change.**

Telegram only. Client credential pairs, email and other Orchestrator setup are outside this packet.

All content derives from [recorded published sources](README.md#source-record). If a value is missing, ask your consultant.

## What you need — CONFIRMED (H1)

| Value | Whose it is | Who at the customer | What to ask for | Issuer’s page / documented source |
| --- | --- | --- | --- | --- |
| Telegram Bot Token, from Telegram’s @BotFather | The bot used for the customer company’s Telegram notifications | Business Central administrator with BIFROST OrchSet ori | Obtain the bot token from @BotFather and enter it with Set Telegram Bot Token on Bifrost Orchestrator Setup. The page shows Set or Not set, never the value. | Published source names @BotFather but no issuer web page or chat-ID retrieval page; ask your consultant. Do not guess the recipient. [Source](../../../docs/orchestrator/index.md). |
| Telegram Chat ID for each intended recipient | The intended notification recipient | Business Central administrator sets each person’s Bifröst user setup; verify the recipient | Enter Telegram Chat ID in the User Setup Editor. On each supervised entry choose Notification Type Telegram and verify Notification Recipient; a blank recipient can default to your own chat ID. | Published source names @BotFather but no issuer web page or chat-ID retrieval page; ask your consultant. Do not guess the recipient. [Source](../../../docs/orchestrator/index.md). |

The customer enters all secrets on the Business Central page. Never send secrets by email or chat.

## Kick-off message — CONFIRMED (H2)

```text
We want Telegram notifications for Bifrost Orchestrator beside Foundation.
Administrator with BIFROST OrchSet ori: obtain the company bot token from @BotFather and enter it with Set Telegram Bot Token on Bifrost Orchestrator Setup.
Set Telegram Chat ID in each recipient’s Bifröst user setup and verify that they may receive the job information.
Use the Bifrost Setup Wizard to allow the required HTTP requests.
On each intended entry choose Notification Type Telegram and verify Notification Recipient; do not assume a default recipient is the job owner.
The recipient assistance action sends a real test notification; agree a recipient and test before using it.
The customer enters all secrets on the Business Central page. Never send secrets by email or chat.
If anything is unclear, ask your consultant.
```

## Catalogue values — CONFIRMED

Confirmed values; the status marker is not part of the value. Limits: 120/120/120/160 characters.

| Field | Status | Proposed value |
| --- | --- | --- |
| `tryFirst` | CONFIRMED | Check whether the Telegram bot is set up before enabling a job’s notifications. |
| `examples.everyday` | CONFIRMED | Receive a Telegram notification when a supervised job fails or restarts. |
| `examples.advanced` | CONFIRMED | Check each supervised entry’s Telegram recipient before enabling notifications. |
| `scenario` | CONFIRMED | Add Telegram notifications to supervised Business Central jobs using the company bot and each recipient’s chat ID. |

## Try this — CONFIRMED (H3)

Prompt 1 is from the published notification guide; prompt 2 from user scenario 4; prompt 3 restates the published supervised-entry settings and is a proposal. Prompt 2 sends a real notification: confirm the intended recipient and permission before any execution. No Telegram call is authorized or made by this drafting task.

1. “Is the Telegram bot set up for this company?”
2. “Send me a Telegram message saying: Hello from Business Central!”
3. “Show the notification settings for this supervised job.”

Sources: [Source 1](../../../help/orchestrator/orchestrator-setup.md), [Source 2](../../../docs/orchestrator/index.md), [Source 3](../../../docs/orchestrator/usage/notifications-and-credentials.md), [Source 4](../../../docs/orchestrator/user-scenarios.md).
