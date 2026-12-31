---
title: "Ræsa keðju þegar eitthvað gerist"
sidebar_position: 13
description: "Láttu atburð í Business Central ræsa keðju: bókað skjal, útgáfu, samþykkt, breytta færslu, sent skjal eða vefkrók. Í bakgrunni, eða strax svo að keðjan geti stöðvað notandann."
---

Þessar leiðbeiningar eru fyrir kerfisstjórann sem vill að keðja ræsist sjálf þegar eitthvað gerist í
Business Central, í stað þess að nota **Keyra núna** eða tímaáætlun. Að þeim loknum getur þú valið
réttan atburð, sett upp línu fyrir hann, ákveðið hvort keðjan keyrir í bakgrunni eða strax og slökkt á
öllu aftur þegar þess þarf.

Þú þarft keðju sem virkar þegar þú keyrir hana handvirkt (sjá
[Búa til og keyra keðjur](./playbooks.md)) og heimildasamstæðuna `BIFROST EventAdm ori`.

## Hvernig þetta virkar {#how-it-works}

Lína á síðunni **Keðjuatburðir Bifrastar** segir: þegar þessi atburður verður og færslan fellur að
síunni, keyrðu þessa keðju.

```mermaid
flowchart LR
  E["Atburður verður"] --> F{"Fellur hann að síu línunnar?"}
  F -- "nei" --> N["Ekkert ræsist"]
  F -- "já" --> R{"Keyrsla"}
  R -- "í bakgrunni" --> B["Keðjan keyrir úr vinnsluröðinni. Notandinn er ekki stöðvaður"]
  R -- "strax" --> P["Keðjan keyrir á meðan notandinn bíður"]
  P -- "lokið" --> G["Notandinn heldur áfram"]
  P -- "endar á skrefinu Stöðva með villu" --> S["Notandinn fær villutextann þinn"]
  P -- "getur ekki gefið svar" --> C["Línan ræður: Stöðva eða Halda áfram"]
```

Keðjan fær atburðinn með sér: hvaða atburður þetta var, hvenær hann varð, hver olli honum, hvaða færslu
hann varðar og nokkur gildi úr þeirri færslu, til dæmis númer skjalsins og númer viðskiptamanns eða
lánardrottins. Skrefin nota þessi gildi eins og hvert annað inntak.

## Atburðirnir {#the-events}

Reiturinn **Atburður** sýnir atburði þeirra forrita sem eru uppsett. Bifröst stjórnandi er með þessa:

| Flokkur | Atburðir | Keðjan keyrir |
|---|---|---|
| Bókuð skjöl | **Sölureikningur bókaður**, **Sölukreditreikningur bókaður**, **Söluafhending bókuð**, **Móttaka söluskila bókuð**, **Innkaupareikningur bókaður**, **Innkaupakreditreikningur bókaður**, **Innkaupamóttaka bókuð**, **Afhending innkaupaskila bókuð** | Í bakgrunni |
| Útgáfa og enduropnun | **Söluskjal gefið út**, **Söluskjal enduropnað**, **Innkaupaskjal gefið út**, **Innkaupaskjal enduropnað** | Í bakgrunni |
| Samþykktir | **Samþykktar óskað**, **Samþykkt veitt**, **Samþykki hafnað** | Í bakgrunni |
| Sent skjal | **Skjal sent** | Í bakgrunni eða strax |
| Færslur | **Færsla stofnuð**, **Færslu breytt**, **Færslu eytt**, **Færsla endurnefnd** | Í bakgrunni |
| Vefkrókur | **Vefkrókur móttekinn** | Í bakgrunni eða strax |
| Athuganir fyrir útgáfu og bókun | **Söluskjal: fyrir útgáfu**, **Söluskjal: fyrir bókun**, **Innkaupaskjal: fyrir útgáfu**, **Innkaupaskjal: fyrir bókun** | Alltaf strax |

Bifröst Ísland bætir við fimm atburðum fyrir skil sem skipta um stöðu. Sjá
[Ræsa keðju þegar staða skila breytist](/iceland/usage/playbook-events/).

Bifröst verkefni bæta við atburðum fyrir vettvangsheimsóknir, eftirfylgnibeiðnir og notkun á
tímaskýrslum; sjá [Ræsa keðju út frá verkefnavinnu](/projects/usage/playbook-events/).

Bifröst Subscription Billing bætir við atburðum fyrir skjölin sem reikningskeyrsla stofnar; sjá
[Ræsa keðju út frá reikningskeyrslu](/subscription-billing/usage/playbook-events/).

Bifröst Attachments bætir við atburðum fyrir skrár sem Bifröst skrifar í geymslu og fyrir innflutning
gagnaskipta; sjá [Ræsa keðju út frá skrá eða innflutningi](/attachments/usage/playbook-events/).

Veldu atburðinn eftir því hvaða stund þú átt við:

- **Bókuð skjöl.** Einn atburður fyrir hvert bókað skjal, svo að bókun sem afhendir og reikningsfærir
  gefur tvo. Forskoðun bókunar gefur engan. Fyrirframgreiðslureikningar og
  fyrirframgreiðslukreditreikningar gefa engan.
- **Útgáfa og enduropnun.** Skjal er gefið út eða enduropnað, af notanda, verki eða
  samþykktarverkflæði. Útgáfan sem bókun gerir sjálf gefur engan atburð.
- **Samþykktir.** **Samþykktar óskað** kemur einu sinni fyrir hverja samþykktarfærslu þegar hún verður
  opin; það gefur engan nýjan atburð að framselja færslu. **Samþykkt veitt** og **Samþykki hafnað**
  koma fyrir færsluna sem samþykkjandinn svaraði.
- **Sent skjal.** Skjal sem fer í gegnum forstillingu skjalasendingar þar sem **Bifröst keðja** er
  valin sem rafrænt skjal. Valkostirnir eru sölutilboð, pöntunarstaðfesting, bókaður sölureikningur,
  bókaður sölukreditreikningur, bókuð söluafhending og innkaupapöntun. Slík forstilling þarf línu sem
  kveikt er á: án hennar er sendingu með forstillingunni hafnað. Um það að senda skjalið sem UBL á
  þennan hátt, sjá
  [Senda UBL-skjöl með Senda í Business Central](/iceland-docex/usage/send-from-business-central/).

  Fyrir bókaða söluafhendingu fer það eftir því hvernig hún er send hvaða viðskiptamann keðjan fær:

  | Hvernig hún er send | Viðskiptamaður í atburðinum |
  |---|---|
  | **Bóka og senda** á sölupöntuninni | Viðskiptamaðurinn sem selt er til |
  | **Senda** á bókuðu afhendingunni | Viðskiptamaðurinn sem reikningsfært er á |

- **Færslur.** Færsla í töflu sem þú velur er stofnuð, henni breytt, eytt eða hún endurnefnd, hvort
  sem notandi, innlestur eða verk gerði það. Ekki er hægt að velja töflur Bifrastar sjálfrar, töflur
  notenda og heimilda eða aðrar kerfistöflur.
- **Vefkrókur.** Annað kerfi sendir vefkrók til Bifrastar.
- **Athuganir fyrir útgáfu og bókun.** Keðjan er spurð áður en sölu- eða innkaupaskjal er gefið út eða
  bókað og getur stöðvað það. Ef fyrirtækið notar samþykktarverkflæði skaltu nota atburðina
  **fyrir bókun**. Sjá
  [Athuga skjal fyrir útgáfu eða bókun](/help/orchestrator/playbooks/#check-a-document-before-release-or-posting).

Spyrðu aðstoðarmanninn hvaða atburðir eru uppsettir og hvernig hver þeirra getur keyrt.

:::tip[Dæmi um fyrirmæli]

„Hvaða atburðir geta ræst keðju hér og hverjir þeirra geta keyrt strax?“

:::

## Setja upp línu {#set-up-a-line}

Leiðbeiningarnar **Setja upp atburð** á síðunni búa línuna til fyrir þig; sjá
[Með leiðbeiningunum Setja upp atburð](#set-up-event). Þær setja enga töflusíu og engar færibreytur og
hafa enga forskoðun: það gerir þú á síðunni á eftir. Í höndunum:

1. Á [síðunni **Bifröst**](/help/foundation/bifrost/) skaltu velja **Uppsetning** og síðan **Keðjuatburðir**. Síðan **Keðjuatburðir Bifrastar** finnst ekki í leitinni. Þú getur líka valið **Keðjuatburðir** í **Uppsetning Bifröst stjórnanda**, á **Bifröst keðjur** og á keðjuspjaldinu; sé hún opnuð af spjaldinu sýnir hún aðeins línur þeirrar keðju. Aðgerðin birtist notendum sem hafa heimild til að opna síðuna.
2. Í nýrri línu skaltu skrá **Kóði** og **Lýsing** og velja **Atburður** og **Keðja**.
3. Ef atburðurinn er með eigin stillingar skaltu velja **Uppsetning**:

   | Atburður | Það sem þú velur |
   |---|---|
   | **Skjal sent** | **Forstilling skjalasendingar**, og **Skjal** ef línan er aðeins fyrir eina gerð skjala. Hafðu **Skjal** autt fyrir öll skjöl í listanum |
   | Færsluatburður | Töfluna (**Nr. töflu**). Fyrir **Færslu breytt**: reitina sem þurfa að hafa breyst, og **Aðeins þegar færslan byrjar að passa**. Fyrir **Færslu eytt**: reitina sem á að senda, því færslan er horfin þegar keðjan keyrir |
   | **Vefkrókur móttekinn** | Síu á **Uppruni** og á **Tegund** vefkróksins. Hafðu báðar auðar til að taka alla vefkróka |

4. Í **Töflusía** skaltu velja hnappinn og setja síu ef aðeins sumar færslur eiga að ræsa keðjuna:
   einn viðskiptamaður, ein tegund skjals, upphæðir yfir mörkum. Sían er prófuð með gildunum eins og
   þau eru þegar atburðurinn verður. Ekki er hægt að nota reiknaða reiti, og vefkrókur hefur enga
   færslu til að sía. Fyrir færsluatburð skaltu fyrst velja töfluna í **Uppsetning**. Lína með
   **Skjal sent** getur aðeins haft síu þegar þú hefur valið **Skjal**.
5. Með **Færibreytur** getur þú gefið keðjunni meira inntak: fastan texta, tölu eða satt/ósatt, eða
   gildi úr atburðinum (**Úr atburðinum**), skrifað sem `@data.` og heiti gildisins. Skráðu aldrei
   lykilorð eða lykil sem færibreytu.
6. Í **Keyrsla** skaltu velja **Í bakgrunni** eða **Strax**. Flestir atburðir leyfa aðeins
   **Í bakgrunni**. Fyrir línu sem keyrir strax skaltu stilla **Ef athugun er ekki möguleg**. Hvoru
   tveggja er lýst í [Í bakgrunni eða strax](#in-the-background-or-at-once).
7. Veldu **Forskoða**. Þá sérðu hvað línan myndi senda keðjunni fyrir raunverulegt dæmi. Ekkert er
   keyrt. Ef atburðurinn er **Skjal sent** og dæmið er bókuð afhending þar sem selt er til annars
   viðskiptamanns en reikningsfært er á, sýnir forskoðunin viðskiptamanninn sem reikningsfært er á, og athugasemd undir beiðninni nefnir báða.
8. Hakaðu við **Virk**. Línan er prófuð á þeirri stundu: forrit atburðarins er uppsett, keðjan er til
   og sían, stillingarnar og færibreyturnar eru gildar. Þegar þú breytir línu síðar er slökkt á henni
   og þú kveikir á henni aftur.

**Seinkun í sekúndum** lætur bakgrunnskeyrslu bíða áður en hún hefst. Fyrir **Færslu breytt** er hún
60 sekúndur þegar þú velur atburðinn, svo að nokkrar breytingar sem einn notandi gerir á sömu færslu
gefi eina keyrslu en ekki eina fyrir hverja breytingu.

Lína fyrir færsluatburð tekur gildi í nýjum lotum ef engin önnur virk lína vaktaði töfluna fyrir
sams konar breytingu: innskráðir notendur þurfa að skrá sig inn aftur. Það virkar strax að
slökkva á línu. Ekki er hægt að kveikja á línu fyrir færsluatburð á meðan uppsetningarhamur er virkur.

### Með leiðbeiningunum Setja upp atburð {#set-up-event}

**Setja upp atburð** á **Keðjuatburðir Bifrastar** opnar leiðbeiningar sem búa línurnar til skref fyrir
skref. Allt sem þær búa til er líka hægt að búa til í höndunum, eins og lýst er hér að ofan. Þú þarft
`BIFROST EventAdm ori`.

1. **Hvað ræsir keðjuna?** Veldu atburðinn. **Þegar sölu- eða innkaupaskjal er sent** (atburðurinn
   **Skjal sent**) er fyrst í listanum og hinir uppsettu atburðirnir koma á eftir.
2. **Hvaða keðja keyrir?** Veldu keðjuna. Ef engin keðja er til enn segja leiðbeiningarnar það og vísa
   með tengli á **Bifröst keðjur**.
3. **Hvaða skjöl ræsa keðjuna?** Aðeins fyrir **Skjal sent**. Veldu eitt eða fleiri skjöl, eða
   **Öll skjöl**. Hvert skjal fær sína línu en öll skjölin fá eina línu saman.
4. **Hvaða forstilling skjalasendingar ræsir keðjuna?** Aðeins fyrir **Skjal sent**. Veldu forstillingu
   skjalasendingar sem er þegar með **Bifröst keðja** í **Rafrænt skjal**, eða kveiktu á
   **Búa til nýja forstillingu** og skráðu **Kóði** og **Lýsing**. Ný forstilling er með
   **Bifröst keðja** sem rafrænt skjal og Nei fyrir prentara, tölvupóst og disk, og hún er aldrei gerð
   að sjálfgefinni forstillingu. Forstillingu sem er þegar til er ekki breytt.
5. **Hvenær keyrir keðjan?** Veldu **Í bakgrunni** eða **Strax** í **Keyrsla**. Aðeins þeir kostir sem
   atburðurinn leyfir eru í boði.
6. **Yfirferð.** Leiðbeiningarnar sýna línurnar sem þær búa til og línurnar sem eru þegar til og er ekki
   breytt. Fyrir **Skjal sent** getur þú kveikt á **Kveikja núna**, sem er slökkt í upphafi.
7. Veldu **Ljúka**. Leiðbeiningarnar búa til allt sem yfirferðin sýnir, eða ekkert. Ef eitthvað mistekst
   sýna þær ástæðuna og þú getur farið til baka.

Gott að vita:

- **Fyrir Skjal sent eru aðeins línur sem vantar búnar til.** Lína sem er þegar til er nefnd og henni er
  ekki breytt. Þegar allar línurnar sem þú valdir eru þegar til er ekki hægt að velja **Ljúka**. Það er
  heldur ekki hægt ef þú valdir **Öll skjöl** og línur fyrir einstök skjöl eru þegar til, því að keðjan
  myndi ræsast tvisvar fyrir þau skjöl. Farðu til baka og veldu í staðinn skjölin sem eftir eru.
- **Fyrir aðra atburði eru línurnar sem eru til nefndar.** Atburður án stillinga fær ekki aðra línu
  fyrir sömu keðju þegar hann er þegar með línu án töflusíu. Færsluatburður eða vefkrókur getur haft
  margar línur og því búa leiðbeiningarnar alltaf til nýja.
- **Leiðbeiningarnar setja enga töflusíu og engar færibreytur.** Bættu þeim við á síðunni á eftir.
  Slökkt er á línu sem þú breytir, svo hafðu slökkt á **Kveikja núna** þegar línan þarf enn síu.
- **Lína fyrir annan atburð en Skjal sent er búin til óvirk.** Ef atburðurinn er með stillingar opnast
  þær eftir **Ljúka**. Kveiktu sjálf(ur) á línunni á **Keðjuatburðir Bifrastar** þegar hún er tilbúin.
- **Lína fyrir Skjal sent sem slökkt er á stöðvar sendingu.** Án **Kveikja núna** er sendingu með
  forstillingunni hafnað þar til þú kveikir á línunni, nema kveikt sé á annarri línu fyrir þá
  forstillingu.
- **Eftir línu fyrir Skjal sent setur þú forstillinguna þar sem hún er notuð:** á viðskiptamanninn eða
  lánardrottininn. Glugginn sem opnast þegar þú sendir skjal sýnir valkosti þeirrar forstillingar og í
  honum er enginn reitur fyrir aðra forstillingu; láttu valkostina óbreytta. Leiðbeiningarnar breyta
  engum viðskiptamanni og engum lánardrottni.
- **Kóði línu** er kóði keðjunnar og fyrsta lausa númerið, til dæmis `GUIDE-NOTIFY-001`. Þú getur
  breytt kóðanum og lýsingunni á síðunni.
- **Forstillingar skjalasendinga þurfa sína eigin heimild.** `BIFROST EventAdm ori` veitir engin
  réttindi að þeim. Notandi sem getur aðeins lesið þær getur valið forstillingu sem er til, og notandi
  sem getur ekki lesið þær getur aðeins sett upp aðra atburði.

### Með aðstoðarmanni {#with-an-assistant}

Aðstoðarmaður getur undirbúið línu og sýnt hvað hún myndi senda, en hann getur ekki kveikt á henni. Það gerir
manneskja á síðunni. Notandi aðstoðarmannsins þarf `BIFROST EventAdm ori` til að stofna línu eða breyta
henni.

1. Segðu aðstoðarmanninum hvaða atburður á að ræsa hvaða keðju og fyrir hvaða færslur.

   :::tip[Dæmi um fyrirmæli]

   „Stofnaðu keðjuatburðarlínuna GUIDE-PINV sem ræsir keðjuna GUIDE-NOTIFY þegar innkaupareikningur frá lánardrottni GUIDE-V001 er bókaður.“

   :::

2. Biddu aðstoðarmanninn að sýna hvað línan myndi senda og hve oft hún hefði ræst.

   :::tip[Dæmi um fyrirmæli]

   „Sýndu hvað atburðarlínan GUIDE-PINV myndi senda keðjunni sinni og hve margir bókaðir innkaupareikningar síðustu 7 daga falla að henni.“

   :::

3. Spyrðu hvort eitthvað stöðvi línuna enn. Opnaðu síðan **Keðjuatburðir Bifrastar**, lestu línuna
   og hakaðu sjálf(ur) við **Virk**.

   :::tip[Dæmi um fyrirmæli]

   „Er hægt að kveikja á atburðarlínunni GUIDE-PINV? Ef ekki, hvað vantar?“

   :::

## Í bakgrunni eða strax {#in-the-background-or-at-once}

**Í bakgrunni.** Atburðurinn setur verk í vinnsluröðina og notandinn heldur áfram að vinna. Lína sem
keyrir í bakgrunni stöðvar ekki bókun: ef hún getur ekki ræst keðjuna sína halda aðrar línur áfram og
notandinn verður einskis var. Ef bókunin sjálf er afturkölluð er engin keyrsla ræst.

- Keyrslan er gerð sem notandinn sem olli atburðinum, með heimildum þess notanda.
- Sá notandi þarf réttindi til að setja verk í vinnsluröðina. Heimildasamstæðan `BIFROST EventUse ori`
  veitir þau. Notandi án þeirra er ekki stöðvaður, en ræsir enga bakgrunnskeyrslu.
- Til að keyrslan takist þarf notandinn líka réttindi til að keyra keðjur og réttindi að því sem
  keðjan gerir.
- Keyrsla sem mistekst skilur vinnsluraðarfærsluna eftir með stöðuna Villa. **Vinnsluröð** og
  **Atburðaskrá vinnsluraðar** á síðunni opna færslur línunnar sem er valin. Endurræsing færslu keyrir
  alla keðjuna aftur frá fyrsta skrefi, sem notandinn sem endurræsir hana, svo athugaðu fyrst hvað
  misheppnaða keyrslan vistaði.

**Strax.** Keðjan keyrir á meðan notandinn bíður, með heimildum þess notanda, og svar hennar ræður
hvað gerist:

| Niðurstaða | Það sem notandinn sér |
|---|---|
| Keyrslunni er lokið | Ekkert. Notandinn heldur áfram. Fyrir **Skjal sent** segir tilkynning að keðjan hafi keyrt |
| Keyrslan endar á skrefinu **Stöðva með villu** | Villu með nákvæmlega þeim texta sem þú skrifaðir í skrefið |
| Keðjan getur ekki gefið svar og **Ef athugun er ekki möguleg** er **Stöðva** | Villu sem nefnir línuna og ástæðuna |
| Keðjan getur ekki gefið svar og valið er **Halda áfram** | Tilkynningu, og notandinn heldur áfram |

„Getur ekki gefið svar“ þýðir til dæmis að skref mistekst, notandinn má ekki keyra keðjur eða hefur
ekki heimild fyrir því sem keðjan gerir, mállíkan svarar ekki eða keðjuna vantar. Þegar notandinn á breytingu sem er ekki vistuð enn getur keðjan heldur ekki keyrt
strax: lína með **Stöðva** stöðvar notandann og lína með **Halda áfram** keyrir í bakgrunni í staðinn.
Athuganirnar fjórar fyrir útgáfu og bókun keyra aldrei í bakgrunni.

Keðja sem keyrir strax þarf að geta svarað á meðan notandinn bíður. Ekki er hægt að kveikja á línu
þegar keðjan er ekki með neitt virkt skref, er með skref sem reynir aftur síðar eða bíður eftir að
manneskja staðfesti.

### Hvað stöðvun getur afturkallað og hvað ekki {#what-stop-can-and-cannot-undo}

- **Fyrir útgáfu og fyrir bókun** skilur stöðvun skjalið eftir eins og það var: ekki gefið út, ekki
  bókað og ekkert númer er notað. Keðjur þessara fjögurra atburða mega aðeins lesa.
- **Í hinum atburðunum hefur hluturinn þegar gerst.** Bókað skjal er áfram bókað, skjal sem þegar var
  sent er áfram sent og breytingar sem fyrri skref keðjunnar vistuðu haldast. Sendandi vefkróks fær
  villu og gæti sent vefkrókinn aftur.

Keyrslan og skrefaskrá hennar geymast eftir villu, svo þú getur séð ástæðuna í
[Keyrsluskrá keðju](/help/orchestrator/playbook-instances/).

## Þrjú dæmi {#three-examples}

Heiti og númer eru tilbúningur. Prófaðu hverja línu fyrst í sandkassa.

### Láta vita þegar innkaupareikningur er bókaður {#tell-someone-when-a-purchase-invoice-is-posted}

| | |
|---|---|
| **Atburður** | **Innkaupareikningur bókaður** |
| **Töflusía** | Lánardrottinn sem keypt er af er GUIDE-V001 |
| **Keyrsla** | **Í bakgrunni** |
| **Keðja** | Les bókaða reikninginn og sendir skilaboð |

1. Smíðaðu keðjuna fyrst. Fyrsta skrefið les bókaða innkaupareikninginn með númerinu sem það fær úr
   atburðinum. Næsta skref sendir skilaboðin: Telegram-skilaboð, eða tölvupóst sem er búinn til sem
   drög og síðan sendur (sjá [Skýrslur í tölvupósti með keðju](./reports-by-email.md#the-pattern-they-share)).
2. Stofnaðu línuna með atburðinum, síunni og keðjunni og skoðaðu **Forskoða**.
3. Hakaðu við **Virk**, bókaðu innkaupareikning frá þessum lánardrottni í sandkassanum og skoðaðu
   **Síðasta keyrsla** og **Síðasta niðurstaða** í línunni.

Keyrslan er gerð sem notandinn sem bókar reikninginn. Hver notandi sem bókar innkaupareikninga þarf því
`BIFROST EventUse ori`, réttindi til að keyra keðjur og réttindi að því sem keðjan gerir, hér að lesa
bókaða innkaupareikninga og senda skilaboðin.

Spyrðu aðstoðarmanninn hvernig síðustu keyrslur línunnar gengu.

:::tip[Dæmi um fyrirmæli]

„Ræsti atburðarlínan GUIDE-PINV keðjuna sína í dag og hvernig lauk keyrslunum?“

:::

### Gjalddagi verður að vera virkur dagur {#the-due-date-must-be-a-working-day}

| | |
|---|---|
| **Atburður** | **Söluskjal: fyrir bókun** |
| **Töflusía** | Tegund skjals er Reikningur |
| **Keyrsla** | **Strax** (eini kosturinn fyrir þennan atburð) |
| **Ef athugun er ekki möguleg** | **Stöðva** |
| **Keðja** | Þrjú skref sem aðeins lesa, tvö þeirra **Stöðva með villu** |

Keðjan stöðvar bókun sölureiknings þar sem gjalddaginn er tómur eða er ekki virkur dagur og segir
notandanum hvers vegna. Skrefunum er lýst í
[Dæmi: gjalddagi verður að vera virkur dagur](/help/orchestrator/playbooks/#example-the-due-date-must-be-a-working-day).
Dæmið þarf Bifröst Ísland, sem þekkir íslenska frídaga.

Notaðu fasta athugun eins og þessa þar sem regla getur svarað. Spyrðu mállíkan aðeins þar sem meta þarf
eitthvað, því notandinn bíður eftir svarinu.

### Vefkrókur ræsir keðju {#a-webhook-starts-a-playbook}

| | |
|---|---|
| **Atburður** | **Vefkrókur móttekinn** |
| **Uppsetning** | **Uppruni**: `guide-shop`. **Tegund**: `order.created` |
| **Færibreytur** | Ein færibreyta af tegundinni **Úr atburðinum**: pöntunarnúmerið í meginmáli vefkróksins |
| **Keyrsla** | **Í bakgrunni** |
| **Keðja** | Les pöntunarnúmerið og vinnur verkið |

1. Bifröst þarf þegar að taka við vefkrókum frá hinu kerfinu. Business Central samstarfsaðilinn þinn
   setur áframsendinguna upp. Auðkennið sem áframsendir þá þarf `BIFROST Webhook ori`, og fyrir
   bakgrunnskeyrslu einnig `BIFROST EventUse ori`, réttindi til að keyra keðjur og réttindi að því sem
   keðjan gerir.
2. Stofnaðu línuna og veldu **Uppsetning**. Með **Uppruni** og **Tegund** tekur línan aðeins þá
   vefkróka sem þú átt við. Há- og lágstafir skipta máli nema sían byrji á `@`.
3. Keðjan fær uppruna, tegund, hausa og meginmál vefkróksins. Meginmál í JSON má nota beint; meginmál
   í XML eða hreinum texta berst sem texti og fyrsta skref keðjunnar les það.
4. Farðu með innihaldið sem gögn utan frá. Láttu keðjuna athuga það sem hún fær áður en hún breytir
   nokkru og láttu texta úr vefkróki aldrei ráða því hvað keðjan gerir.

Algengum hausum fyrir lykla og vafrakökur, til dæmis `Authorization`, er sleppt. Meginmálið og aðrir
hausar geymast með keyrslunni, svo sendandinn má ekki setja lykil þar.

Ef línan keyrir strax og stöðvar fær sendandinn villu og gæti sent aftur. Notaðu **Í bakgrunni**, eða
**Halda áfram**, þegar misheppnuð keyrsla má ekki berast sendandanum.

Hitt kerfið getur líka verið annað Business Central sem sendir viðskiptaatburði. Það er ekki hægt að nota enn;
[Viðskiptaatburðir](./business-events.md#from-one-business-central-to-another) skýrir hvers vegna og hvernig það mun virka.

Biddu aðstoðarmanninn að sýna hvað lína myndi senda fyrir vefkrók.

:::tip[Dæmi um fyrirmæli]

„Sýndu hvað atburðarlínan GUIDE-HOOK myndi senda keðjunni sinni fyrir dæmi um vefkrók af tegundinni order.created frá upprunanum guide-shop.“

:::

## Slökkva á öllu {#turn-everything-off}

**Slökkva á öllum atburðum** á síðunni slekkur á öllum línum og setur atburðarkeyrslur sem bíða í
vinnsluröðinni í bið. Notaðu aðgerðina þegar lína stöðvar notendur sem ættu að geta haldið áfram, eða
þegar keðjur ræsast sem ættu ekki að gera það. Á meðan slökkt er á línunum er sendingu með
forstillingu skjalasendingar sem er stillt á **Bifröst keðja** hafnað, svo veldu aðra forstillingu þar
til kveikt er á línu aftur.

Forritið takmarkar líka sjálft hvað atburðir geta ræst:

- Slökkt er á línu sem hefur ræst um 1000 keyrslur á klukkustund. Þetta á ekki við línu sem keyrir
  strax með **Stöðva**, því athugun sem slökkt er á án þess að nokkur viti væri engin athugun.
- Keðja er ekki ræst aftur af atburði sem hún olli sjálf, og röð keðja sem ræsa hver aðra með atburðum
  er mest fimm liðir.
- Eftir afritun fyrirtækis eða umhverfis er slökkt á öllum línum í afritinu og verk sem voru afrituð
  keyra ekkert.

Ekki er hægt að eyða keðju sem virk lína notar. Slökktu fyrst á línunni.

## Hver getur sett þetta upp {#who-can-set-it-up}

| Heimildasamstæða | Fyrir |
|---|---|
| `BIFROST EventAdm ori` | Þau sem setja upp atburðarlínur og breyta þeim |
| `BIFROST EventUse ori` | Notendur sem eiga að geta ræst bakgrunnskeyrslur með vinnu sinni. Valfrjáls: án hennar er notandinn ekki stöðvaður og engin bakgrunnskeyrsla ræsist |

Hvorug samstæðan er hluti af annarri samstæðu Bifröst stjórnanda og hvorug veitir réttindi til að
keyra keðjur eða að því sem keðja gerir. Úthlutaðu þeim með þeim samstæðum sem fólk hefur þegar; sjá
[Heimildasamstæður](../index.md#permission-sets).

## Næstu skref {#next-steps}

- [Bifröst keðjur: Keðjuatburðir](/help/orchestrator/playbooks/#playbook-events) fyrir nánari lýsingu á hverjum reit.
- [Það sem keðja þarf til að virka](./what-a-playbook-needs.md) áður en þú smíðar keðjuna.
- [Senda UBL-skjöl með Senda í Business Central](/iceland-docex/usage/send-from-business-central/) um atburðinn **Skjal sent** frá upphafi til enda.
- [Viðskiptaatburðir](./business-events.md) til að láta Business Central segja öðrum kerfum þegar eitthvað gerist.
- [Keðjur í daglegri notkun](./playbooks-in-daily-use.md) með fleiri dæmum.
