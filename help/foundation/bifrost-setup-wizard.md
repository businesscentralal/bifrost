---
id: bifrost-setup-wizard
title: "Bifrost Setup Wizard"
---

The **Bifrost Setup Wizard** is the single destination for every Bifrost setup notification. No individual Bifröst application ever shows its own setup banner — when something needs attention (the license agreement, outbound HTTP, credentials, the trial, the MCP server connection), [Bifrost Setup](/help/foundation/bifrost-setup/) points here, and the wizard walks through every application that is currently installed.

Open it from the Assisted Setup list, from **Setup Wizard** on Bifrost Setup, or from **Start setup wizard** on a Bifrost Setup notification. Every company runs it once: until the wizard is finished, Bifröst refuses all calls for the company.

## Steps

| Step | What happens |
| --- | --- |
| **1. Welcome** | Explains what Bifröst stores with Origo (a one-way hash of your tenant ID, the configuration of this company and its message usage) and shows the End-User License Agreement. Select **I accept the End-User License Agreement** to continue. |
| **2. HTTP** | Lists every installed Bifröst application and whether it may make outbound HTTP requests. See [HTTP step](#http-step). |
| **3. Credentials** | Not shown: the wizard goes from the HTTP step to the licensing step. Enter credentials from **Secrets** on Bifrost Setup - see [Credentials step](#credentials-step). |
| **4. Licensing** | Depends on the environment - see [Licensing step](#licensing-step). |
| **5. MCP server connection** | Shows the MCP server URL to add to your AI agent, the link an administrator (Global Administrator or Application Administrator in Microsoft Entra) uses to authorise the Origo Bifrost enterprise application, and links to the Bifröst connector in the AI agent stores. |
| **6. Finish** | Choose **Finish** to approve the license agreement for this company, register the company with the licensing service and, in an online production environment on the **Trial** license type, activate the trial. On Subscription, **Finish** activates no trial. On an on-premises installation, or a DEV extension in an online sandbox, **Finish** approves the license agreement, does not register the company with the licensing service, and starts the trial of the environment if it has not been started. In an evaluation company outside production (a company that is marked as an evaluation company and has the name of a Microsoft demonstration company), **Finish** does not approve the license agreement, register the company or start a trial, because none of that is required there. If **Enable recommended retention policies** is turned on, **Finish** also creates and enables them - see [Retention policies](#retention-policies). The assisted setup is then marked as complete. |

### HTTP step

Outbound HTTP is required by most Bifröst applications — Bifröst Foundation needs it to reach the licensing service. The step shows the [Bifrost Applications](/help/foundation/registered-apps/) list with each application's HTTP status.

-   **Enable HTTP for all apps** is shown whenever at least one installed Bifröst application still has outbound HTTP disabled. Running it enables outbound HTTP for every listed application in one action.
-   If you do not have permission to change extension settings, the action is disabled and a note explains: _"You do not have permission to change extension settings. Ask an administrator with the SUPER permission set (or write permission on table NAV App Setting) to enable Allow HttpClient Requests for the applications listed above."_
-   **Verify** re-reads the HTTP status of every application without leaving the step.

### Credentials step

Every installed Bifröst application can register the credentials it needs with the shared secret store (see [Bifrost App Secrets](/help/foundation/bifrost-app-secrets/)). The wizard does not show the [Credentials](/help/foundation/wizard-credentials/) step: enter the values from **Secrets** on Bifrost Setup.

Missing credentials are never an error here or on Bifrost Setup — a credential that is not set disables the operations that depend on it, and can be entered later from **Secrets** on Bifrost Setup.

### Licensing step

| Environment | What the step shows |
| --- | --- |
| **Production (online), Trial** | The trial messages: **1,000 User + 1,000 App Registration messages**, activated once per Microsoft Entra tenant. **Finish** activates the trial if the tenant has not had one yet. On the **Trial** license type, the step also explains how the Subscription license starts: when your Bifröst Partner invites the tenant as a Customer and you accept. |
| **Production (online), Subscription** | Trial activation does not apply to Subscription, and **Finish** activates no trial. Your company and user [monthly message quotas](/licensing/license-types/#monthly-quotas) still apply. |
| **Sandbox (online)** | **Sandbox Licensing**: licenses are not activated in a sandbox. See [Sandbox environments](/licensing/license-types/#sandbox-environments) for how a sandbox is licensed. |
| **On-premises, or a DEV extension in an online sandbox** | The trial of the environment is 90 days or 1,000 messages, whichever comes first, shared by every company in the environment. **Activate Trial** starts it on the installation itself: nothing is sent to the licensing service, and no usage is reported. The action is shown until the trial has been started; if you do not choose it, **Finish** starts the trial. **Activated On** shows when the trial started, and **Status** shows the license state of the environment. A trial that has expired cannot be started again: choose **Request License** on Bifrost Setup to continue. **Finish** completes whatever the license state is. |

See [Licensing](/licensing/) for the license model.

### Retention policies

The Bifröst log tables grow until a retention policy cleans them up. The last step offers **Enable recommended retention policies**. It is off each time the wizard opens. When it is on, **Finish** creates and enables these policies in the company:

| Table | Kept for |
| --- | --- |
| Bifrost Message, Bifrost Integration and Bifrost Note | 3 months |
| Bifrost Delete Log | 6 months |
| Temporary storage for uploaded files | 1 week |
| Bifrost Request Log | 1 month |

A policy that is already enabled is kept as it is. A disabled policy that has a period or lines is enabled, and its period is not changed. A disabled policy with neither is left as it is. You can turn the option on only with the Retention Pol. Admin permission set or SUPER. Without it, an administrator can choose **Enable Recommended Retention Policies** on [Bifrost Setup](/help/foundation/bifrost-setup/) later.

## Tips

-   A new installation always starts on the **Trial** license. The **Subscription** license begins later, when the tenant accepts an invitation from a Bifröst Partner - see [License types](/licensing/license-types/#subscription).
-   Nothing you do in the wizard is destructive: **Back** and **Next** never discard values you have already entered, and you can run the wizard again at any time.
-   **Revoke EULA Approval** on Bifrost Setup withdraws the approval for the company; run the wizard again to restore it.
