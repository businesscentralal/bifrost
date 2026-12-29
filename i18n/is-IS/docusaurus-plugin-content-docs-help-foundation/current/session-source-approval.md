---
id: session-source-approval
title: "Samþykkja uppruna setu"
---

Fylgdu [Samþykktu setu aðstoðarmannsins](/foundation/session-approval/) fyrir skref, heimildir og úrlausn vandamála.

**Samþykkja uppruna setu** biður þig um að samþykkja uppruna skilaboða - til dæmis
gervigreindaraðstoðarmann eða samþættingu - áður en hann má senda Bifröst-skilaboð sem notandinn þinn.
Þegar notandauppsetningin þín krefst samþykkis er skilaboðum frá uppruna sem þú hefur ekki samþykkt
hafnað; uppruninn biður þá um samþykki og fær tengil á þessa síðu sem þú opnar.

Beiðnin getur einnig tilgreint **kallarann** - gervigreindarforritið sem setan kemur frá, til dæmis
Claude eða ChatGPT. Kallarakóðinn er valkvæður í bili. Beiðni án kallarakóða, eða með auðum kóða, er
tekin gild, og kóði sem beiðnin sendir er samt athugaður. Beiðni án kóða athugar kallara sem þegar er
skráður á þann uppruna og heldur honum. Skráðum kallara sem er ekki leyfður er hafnað á sama hátt og
beiðni sem nefnir hann. Uppruni sem hefur engan skráðan kallara er ekki athugaður.
Fyrirtækið heldur lista, **Bifrastarkallarar**, yfir þá kallara sem mega fá samþykkt uppruna setu hér;
sjá [Bifrastarkallarar](#bifrost-callers).

| Reitur | Lýsing |
| --- | --- |
| **Uppruni setu** | Uppruninn sem biður um samþykki. |
| **Kallari** | Gervigreindarforritið sem er skráð á þennan uppruna. Birtist þegar kallari er skráður. |
| **Lýsing** | Hvers vegna upprunanum er treyst. |
| **Ég samþykki þennan uppruna setu** | Staðfestir að þú treystir upprunanum. |
| **Leyfa þennan kallara** | Birtist þegar kallarinn er ekki leyfður í þessu fyrirtæki. Kveiktu á þessu til að leyfa kallarann hér og samþykktu síðan upprunann. Aðeins notandi sem má breyta Bifrastarkallurum getur stillt þetta. |

Ef kallarinn er ekki leyfður sýnir síðan þessa viðvörun: *Þetta er nýr kallari sem er ekki leyfður í þessu fyrirtæki. Notandi sem má breyta Bifrastarkallurum getur leyft hann hér; án þeirrar heimildar er ekki hægt að samþykkja þessa setu.*

Veldu **Samþykkja** til að leyfa upprunann, eða **Hætta við** til að loka síðunni án þess að
samþykkja hann. Þar til þú samþykkir hann er skilaboðum frá upprunanum hafnað. Ef kallarinn er ekki
leyfður er **Samþykkja** hafnað þar til kallarinn er leyfður — annaðhvort með **Leyfa þennan kallara**
ef þú hefur heimild, eða af kerfisstjóra á **Bifrastarkallarar**. Notandi án þeirrar heimildar sér
viðvörunina og getur ekki samþykkt setuna.

Ef slökkt er á **Leyft** fyrir kallara á **Bifrastarkallarar** fara allir upprunar setu sem samþykktir
voru undir þeim kallara í þessu fyrirtæki aftur í bið. Ef kveikt er aftur á **Leyft** eru þeir ekki
samþykktir sjálfkrafa; hver notandi þarf að samþykkja aftur.

Listinn stjórnar því hvaða forrit ná til Business Central í gegnum MCP. Hann er ekki öryggismörk
gagnvart biðlara sem kallar beint á Cloud Events; sá biðlari þarf áfram heimilað Entra-auðkenni,
samþykkt Bifröst-forrit og samþykki uppruna setu fyrir hvern notanda.

## Uppruni seta {#session-sources}

**Uppruni seta** sýnir samþykktan uppruna seta og uppruna sem bíður, fyrir alla notendur. Þessi hjálparsíða opnast einnig þaðan. Opnaðu listann með **Uppruni seta** undir **Uppsetning** á [síðunni **Bifröst**](/help/foundation/bifrost/) eða með **Uppruni seta** á [Uppsetning Bifröst](/help/foundation/bifrost-setup/). Listinn finnst ekki í leitinni. Aðeins samþykktarstjóri getur opnað hann, til dæmis notandi með heimildasamstæðuna `BIFROST SrcApAdm ori`.

| Reitur | Lýsing |
| --- | --- |
| **Notandi** | Notandinn sem uppruni setunnar tilheyrir. |
| **Uppruni** | Uppruni skilaboða setunnar. |
| **Kóði kallara** | Kallarinn sem uppruni setunnar var skráður undir. |
| **Lýsing** | Lýsingin sem var skráð fyrir uppruna setunnar. |
| **Samþykkt þann** | Hvenær uppruni setunnar var samþykktur. Autt gildi þýðir að uppruninn bíður samþykktar. |
| **Samþykkt af** | Notandinn sem samþykkti uppruna setunnar. Berðu saman við **Notandi** til að sjá hvort notandinn samþykkti upprunann sjálfur. |
| **Uppsetningarhamur** | Hvort uppruni setunnar var samþykktur í [uppsetningarham](/foundation/setup-mode/) og hefur uppsetningaraðgang fram að lokatímanum. |
| **Uppsetningarhamur til** | Hvenær uppsetningaraðgangi lýkur fyrir þennan uppruna setu. |

| Aðgerð | Lýsing |
| --- | --- |
| **Samþykkja** | Samþykkir valinn uppruna setu sem bíður, fyrir notanda hans. Ef kallari upprunans er ekki leyfður skaltu fyrst leyfa hann á **Bifrastarkallarar**. |
| **Afturkalla** | Eftir að þú staðfestir bíður samþykktur uppruni setu aftur samþykktar, og uppruni setu sem bíður er fjarlægður af listanum. |

## Bifrastarkallarar {#bifrost-callers}

**Bifrastarkallarar** sýnir kallarana (gervigreindarforritin) sem mega fá samþykkt setu í núverandi fyrirtæki.
Þessi hjálparsíða opnast einnig þaðan. Opnaðu listann með **Kallarar** á [Uppsetning Bifröst](/help/foundation/bifrost-setup/#callers);
hann birtist ekki í Leit.

| Reitur | Lýsing |
| --- | --- |
| **Kóði** | Kóði kallarans sem gervigreindarforritið sendir þegar það biður um samþykkt setu. |
| **Lýsing** | Hvað kallarinn er. |
| **Leyft** | Hvort þessi kallari megi fá samþykkt setu í þessu fyrirtæki. Ef slökkt er á þessu fara allir upprunar setu sem samþykktir voru undir kallaranum aftur í bið. |

Eftir uppsetningu eða uppfærslu eru þekktu gervigreindarforritin bætt við einu sinni sem leyfð; listinn er á
[Uppsetning Bifröst](/help/foundation/bifrost-setup/#callers). Færsla sem er þegar til staðar er látin í friði,
svo kallari sem þú hefur slökkt á helst slökktur. Óþekktur kallari er bættur sjálfkrafa við sem ekki leyfður,
með kóðann sem lýsingu. Notendur með `BIFROST SrcApAdm ori`, `BIFROST SrcApCfg ori` eða `BIFROST Full ori`
geta breytt listanum.
