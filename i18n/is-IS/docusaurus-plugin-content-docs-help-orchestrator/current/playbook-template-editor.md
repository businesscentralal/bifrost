---
id: playbook-template-editor
title: "Ritill keðjusniðmáts"
sidebar_label: "Ritill keðjusniðmáts"
sidebar_position: 26
---

**Ritill keðjusniðmáts** sýnir sniðmát beiðni eins keðjuskrefs í textaritli á heilli síðu, sem er þægilegra en upplýsingareiturinn þegar beiðnin er löng. Opnaðu hann með **Breyta** í upplýsingareitnum [Sniðmát beiðni](/help/orchestrator/playbook-step-template-fact-box/) á spjaldinu [Bifröst keðja](/help/orchestrator/playbook-card/).

Breytingar vistast á skrefið um leið og þú skrifar. Þegar þú lokar ritlinum sýnir upplýsingareiturinn uppfært sniðmát. Ef ekki má breyta keðjunni opnast ritillinn óbreytanlegur.

## Reitir {#fields}

| Reitur | Lýsing |
| --- | --- |
| **Tegund skrefs** | Skrifvarinn: **Skilaboð** fyrir beiðni til aðgerðar eða **Umbreyting** fyrir undirbúning gagna á staðnum. Breyttu henni í hlutanum **Skref** á keðjuspjaldinu. |

Í skrefi af tegundinni **Skilaboð** er sniðmátið JSON-beiðnin sem send er á aðgerðina. Í skrefi af tegundinni **Umbreyting** heitir ritillinn **Inntak umbreytingar**: sniðmátið leggur til gögnin fyrir vörpunina í [Reitaumbreytingum](/help/orchestrator/playbook-card/#transform-fields) á spjaldinu.

Í báðum tilvikum eru gildi sem eru skrifuð sem `@` og slóð á eftir fyllt út þegar skrefið keyrir, eins og lýst er fyrir upplýsingareitinn [Sniðmát beiðni](/help/orchestrator/playbook-step-template-fact-box/). Þegar þú hefur breytt inntakinu skaltu fara aftur á spjaldið og yfirfara skrefið og varpanir þess.
