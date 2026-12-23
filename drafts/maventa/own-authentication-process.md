# Origo: own authentication process for Icelandic companies

For Maventa support, to review and approve Origo's own customer authentication process for Icelandic companies, used by the Business Central app Bifröst Maventa.

## Why an own process

Maventa offers no Netvisor Sign for Iceland, and Icelandic companies cannot sign by e-mail. As the partner, Origo therefore authenticates each Icelandic company itself before authorizing it in Maventa.

## The check

1. A person at the partner looks up the company's Icelandic Registration Number (kennitala) in the Icelandic company registry and VAT register and checks that the number belongs to that company.
2. In Business Central, on the Maventa Authorizations page, that person ticks on the company's row: "I have verified that this Registration Number belongs to this company in the Icelandic company and VAT registry." The row shows the company name and the Registration Number. The app records the user who ticked and the time.
3. When the person confirms, the app checks again that the Registration Number on the customer card, without spaces and hyphens, has exactly 10 digits and equals the Registration Number (KTNR) of the Maventa company. Only then is the authorization sent.

## Who confirms

Only a person with the separately assigned partner administration permission set ("Maventa Partner Admin") can confirm. Companies are confirmed one by one, each as a legal confirmation in that person's name. A batch request (1 to 50 companies) contains only companies that were confirmed one by one beforehand.

## What is refused (nothing is sent)

- the acknowledgement is not ticked;
- the Registration Number is missing, is not 10 digits, or differs from the Maventa company's KTNR;
- the company, customer or Registration Number changed after the tick (the tick is cleared and must be given again);
- the prepared request is older than 15 minutes;
- a batch holds a company that was not confirmed on its own;
- the company is already verified at Maventa, or its last read state is not unverified.

A refusal or an unclear answer from Maventa (for example a timeout) is recorded on the row as failed or unknown. It is not repeated automatically. The user is told to contact Maventa support with the request id (refusal) or to read the actual status again (unknown).

## The reference sent to Maventa

The `authorization_method` sent with each authorization contains:

- the customer number in Business Central;
- the fixed wording "registry verified by user acknowledgement";
- the user who ticked the acknowledgement;
- the UTC time of the acknowledgement.

A batch request carries the same details for every company in it, plus the confirming user and time. The same details stay on the row in Business Central, so Origo can show them on request.

## Data protection

- The Registration Number is not part of the reference and is not stored in the confirmation records. Only a one-way fingerprint (SHA-256) of the company, customer and Registration Number is kept, to detect later changes.
- Maventa keys are kept in Business Central's secret storage. They are not shown or written to the reference.
