---
title: "Business events: let Business Central tell other systems when something happens"
sidebar_label: "Business events"
sidebar_position: 13.5
description: "See, make, change and delete the business event subscriptions of a Business Central environment with your assistant, protect them with a shared secret, and see how an event from one Business Central can start a playbook in another."
---

This guide is for the administrator who wants another system to know when something happens in
Business Central, without asking again and again. Afterwards you can manage the subscriptions with your
assistant, and you know what the receiver must be able to do.

## What a business event is {#what-a-business-event-is}

A business event is a short message that Business Central sends to a web address when something has
happened. Whoever wants the message makes a **subscription**: which event, and which address it goes to.
Most of the events come from Microsoft, and other apps can add their own. Some examples from Microsoft:

| Event | Business Central sends it when |
|---|---|
| **Customer blocked** | A customer is blocked for shipping or invoicing |
| **Sales invoice posted** | A sales invoice is posted |
| **Job queue task failed** | A job in the job queue fails |

The message says that something happened. It holds an ID and a few values, not the whole record: for a
blocked customer, the ID of the customer and how it is blocked. It also says when it happened, in which
company, and holds an ID of the user who caused it. A receiver that needs more reads it from
Business Central itself.

The message is sent only after the change is saved. If the change is rolled back, nothing is sent.

## What you can use today {#what-you-can-use-today}

You can manage subscriptions now, and send events to any receiver that takes them. One part cannot be
used yet: receiving business events from another Business Central.

:::note[Not ready yet]

The public address for receiving business events from another Business Central is not ready yet. The section
[From one Business Central to another](#from-one-business-central-to-another) shows how it will work.

:::

## What is needed {#what-is-needed}

- **An assistant** that is connected to Bifröst; see [Connect your assistant](/setup/#connect-your-ai).
- **The permission set** `Ext. Events - Subscr` from Microsoft for the user who subscribes. Business Central
  shows its name in capital letters in the list of permission sets.
- **Read permission for the data of the event**, for example customers for **Customer blocked**.
- **An address** that starts with `https://`. The one who runs the receiver gives it to you.
- **A shared secret**; see [The shared secret](#the-shared-secret).

## Manage subscriptions with the assistant {#manage-subscriptions}

The assistant works in the environment and company that are selected, unless you name another one in your
request. A subscription belongs to one company: to get the same event from two companies, make two
subscriptions.

In a production environment the assistant asks you to confirm before it subscribes, changes an address
or deletes. It does the same when it cannot tell what type of environment it is. Read the company, the
event and the address before you confirm.

### See which events exist {#see-which-events-exist}

The list depends on the apps that are installed. The names of the events are in English.

:::tip[Example prompt]

“Which business events about customers and sales invoices can we subscribe to in this company?”

:::

### See the subscriptions {#see-the-subscriptions}

:::tip[Example prompt]

“Show the business event subscriptions in this company, with the event and the address.”

:::

### Subscribe {#subscribe}

Replace the text in square brackets with your own address and secret.

:::tip[Example prompt]

“Subscribe to the business event Customer blocked in this company. Send it to [address of the receiver] and use the shared secret [your secret].”

:::

Business Central does not try the address when the subscription is made, so a typing error gives no
message. Look at the subscription in the list, and then try the event in a sandbox: block a customer
there and check that the receiver got the message.

### Change the address {#change-the-address}

The address is the only thing that can be changed. The event, the company and the secret stay the same.

:::tip[Example prompt]

“Send the business event subscription for Customer blocked in this company to this new address instead: [new address].”

:::

### Delete {#delete}

After this Business Central stops sending the event to that address. Other subscriptions are not changed.

:::tip[Example prompt]

“Delete the business event subscription for Customer blocked in this company that goes to [address of the receiver].”

:::

## The shared secret {#the-shared-secret}

Business Central puts the secret inside every event and signs nothing. The secret is therefore the only
proof of who sent the event: anyone who knows the address and the secret can send false events.

- **Make it long and random:** at least 24 random characters, for example from a password manager.
- **Use it for this subscription only.** You type it in the conversation with the assistant, so never use a
  password or a key that opens anything else. Two receivers must not share a secret.
- **The receiver must check it** in every event, and refuse an event with a wrong secret or none.
- **The receiver must not store it or pass it on.** It comes with every event, so remove it before the
  event is saved or sent further.
- **The list shows only the first four characters**, and then stars, so you cannot look the secret up
  afterwards. Make sure that the one who runs the receiver has it.
- **It cannot be changed.** For a new secret, make a new subscription with it and delete the old one.

A subscription does not expire. Delete it when nobody uses it any more.

## From one Business Central to another {#from-one-business-central-to-another}

The other system can also be Business Central. The event then arrives as **Webhook Received**, and an event
line starts a playbook. **This cannot be used yet:** the public address for receiving business events
from another Business Central is not ready yet.

```mermaid
flowchart TD
  A["Sending company: a customer is blocked"] --> B["Subscription"]
  B --> C["Address that receives events (not ready yet)"]
  C --> D["Receiving company: the event Webhook Received"]
  D --> E{"Does an event line match?"}
  E -- "no" --> N["Nothing starts"]
  E -- "yes" --> P["The playbook runs"]
```

You make the event line in the receiving company, on the page **Bifrost Playbook Events**:

1. Make a line with the event **Webhook Received** and choose the playbook.

   ![Event line with the event Webhook Received, turned off](/img/guides/en-us/orchestrator-business-events-line.png)

2. Choose **Setup**. Enter `businesscentral` in **Source** and the technical name of the event in **Type**. It
   has no spaces: `CustomerBlocked` for **Customer blocked**. The assistant shows it in the list of events.

   ![Setup of the line with source businesscentral and type CustomerBlocked](/img/guides/en-us/orchestrator-business-events-setup.png)

3. Choose **Parameters** and add the values that the playbook needs. Choose the type **From the Event** and
   write where the value is, for example `@data.body.payload.CustomerId` for the ID of the customer.
4. Turn on **Enabled**. A person does this on the page; the assistant cannot.

[Start a playbook when something happens](./playbook-events.md#a-webhook-starts-a-playbook) explains the
line, its permissions and how the playbook runs.

## Good to know {#good-to-know}

This applies to every receiver:

- **The same event can come more than once.** The receiver must handle an event twice without doing the
  work twice.
- **Several events can come together.** Business Central always sends a list, also when it holds one event.
- **Business Central tries again** when the receiver does not answer, or answers with an error. It sends the
  same event again about every half a minute, for about 5 minutes after the event happened.
- **An event can be lost.** If the receiver does not answer with success in that time, the event does not come
  again. The subscription is still in the list, and nothing in it shows that an event was lost. Do not let an
  event be the only way to find work: let a scheduled playbook look for what was missed.
- **The ID belongs to the sending company.** The same customer has another ID in another company. A playbook
  in the receiving company must first find the number of the customer in the sending company.
- **Do not make a loop.** Two companies must not send each other events that start each other, for example
  two playbooks that change the same customer back and forth.

Microsoft describes the events in
[Business events on Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/business-events-overview).

## Next steps {#next-steps}

- [Start a playbook when something happens](./playbook-events.md) for the event line in the receiving company.
- [What a playbook needs to work](./what-a-playbook-needs.md) before you build the playbook.
- [For developers](/documentation/end-customers/developers/#get-told-when-it-is-done) for the two events about Bifröst messages.
