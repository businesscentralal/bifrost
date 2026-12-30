---
id: warehouse-setup-wizard
title: "Setja upp Bifröst vöruhús"
sidebar_position: 1
---

**Setja upp Bifröst vöruhús** er leiðsögnin um uppsetningu Bifröst vöruhúss. Hún er fyrir kerfisstjórann
sem setur forritið upp: hún sýnir hvað Vöruhús bætir við Bifröst, segir frá því að HTTP út á við sé óþarft
og útskýrir hvaða heimildasamstæður notendur þurfa.

Opnaðu **Uppsetning með hjálp** og veldu **Setja upp Bifröst vöruhús** undir **Viðbætur**. Einnig má opna leiðsögnina
af síðunni **Bifröst**: veldu **Uppsetning** í valmyndastikunni og síðan **Uppsetning vöruhúss**. Þú getur
keyrt hana aftur hvenær sem er.

## Skref {#steps}

**Velkomin í Bifröst vöruhús.** Lýsir vöruhúsaaðgerðunum: hólfainnihaldi og opnum vöruhúsaaðgerðum,
móttökum og afhendingum frá stofnun, í gegnum forskoðun, til bókunar, og tínslum og frágangi frá stofnun
til skráningar. Gervigreindaraðstoðarmaður og önnur kerfi nálgast þessar aðgerðir í gegnum Bifröst í nafni
innskráðs notanda, innan þeirra marka sem kerfisstjórinn setur. **Sýna aðgerðir** opnar
[Tiltækar skilaboðategundir](/help/foundation/bifrost-message-type-list/), þar sem uppsettar aðgerðir eru
skráðar. **Skjölun** opnar [skjölun Vöruhúss](/warehouse/).

**HTTP út á við er óþarft.** Bifröst vöruhús sendir engar eigin HTTP-beiðnir út á við, svo ekki þarf að
virkja **Leyfa HttpClient-beiðnir** fyrir það.

**Aðgangur notenda.** Útskýrir heimildasamstæður Vöruhúss:

| Heimildasamstæða | Heimilar |
| --- | --- |
| `BIFROST WhsePost ori` | Bókun vöruhúss og skráningu vöruhúsaaðgerða. |
| `BIFROST WhseInv ori` | Einnig reikningsfærslu þegar vöruhúsaafhending er bókuð. |

Notendur þurfa einnig Bifröst-heimildasamstæður grunnkerfisins. Úthlutaðu samstæðunum beint til notenda
eða í gegnum Microsoft Entra öryggishóp; **Opna notendur** og **Opna heimildasamstæður** opna staðlaðar
síður. Leiðsögnin úthlutar aldrei heimildum.

**Tilbúið til að ljúka.** Tekur saman **Vöruhúsaaðgerðir** og **Leiðbeiningar um aðgang**. **Ljúka** merkir
leiðsögnina sem lokið. Að loka leiðsögninni fyrr breytir ekki fyrri lokastöðu.

Notaðu **Til baka** og **Áfram** til að fara milli skrefa.

## Ábyrgð {#responsibility}

Leiðsögnin breytir hvorki HTTP-stillingum, skráir samþykki né úthlutar heimildum. Heimildasamstæðurnar sem
þú úthlutar ráða því hver má bóka og reikningsfæra.
