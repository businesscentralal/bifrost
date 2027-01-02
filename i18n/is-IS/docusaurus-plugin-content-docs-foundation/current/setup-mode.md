---
id: setup-mode
title: "Uppsetningarhamur"
sidebar_label: "Uppsetningarhamur"
sidebar_position: 3
description: "Fyrir kerfisstjóra Bifröst: kveiktu tímabundið á uppsetningarhami svo samþykktur aðstoðarmaður geti sett upp Bifröst og eigin gögn fyrirtækisins, sjáðu hvað hann opnar og hvernig honum lýkur."
---

# Uppsetningarhamur

Þessi síða er fyrir kerfisstjóra Bifröst sem vill að gervigreindaraðstoðarmaður setji upp Bifröst og eigin gögn fyrirtækisins.
Í nýju, tómu fyrirtæki í Business Central, með uppsetningarham virkan, getur aðstoðarmaðurinn sett upp reikningslykilinn
og uppsetninguna sem honum fylgir, tilbúinn til að hefja bókhald. Eftir lesturinn veistu hvernig þú kveikir tímabundið á
**uppsetningarhami**, hvaða uppsetningu hann opnar, hvaða athuganir gilda áfram og hvernig þú slekkur á honum aftur.

Sjá [Samþykktu setu aðstoðarmannsins](/foundation/session-approval/) til að fá samþykkistengil, yfirfara upprunann og samþykkja hann í Business Central.

## Hvað er uppsetningarhamur? {#what-setup-mode-is}

Uppsetningarhamur er **tímabundinn gluggi fyrir eitt fyrirtæki**. Kerfisstjóri kveikir á honum og velur hve lengi hann
varir, og á meðan má samþykktur uppruni breyta tvenns konar uppsetningu:

- **Uppsetning Bifröst sjálfrar:** töflunum þar sem breytingaskrárstillingar, varðveisla, reitavernd og aðrar stillingar
  eru vistaðar, sjá [hér að neðan](#what-it-opens).
- **Eigin uppsetningargögn fyrirtækisins:** reikningslykillinn, bókunarhópar og bókunaruppsetning, VSK-uppsetning,
  greiðsluskilmálar, víddir, upprunakóðar og reikningstímabil. Heimildir og sannprófun Business Central gilda áfram.

Uppsetningartöflur Business Central eru áfram aðgengilegar í biðlaranum fyrir notanda sem hefur heimild, með eða án
uppsetningarhams. Tómt fyrirtæki þarf gluggann áður en aðstoðarmaður getur fyllt þær út. **Breytingaskrárverndin** byrjar
lokuð og breytingaskráin er ekki virk, svo utan uppsetningarhams er aðstoðarmanni neitað um breytingar á þessum töflum
þar til breytingaskráin eða verndin er sett upp. Uppsetningarhamur lyftir þeirri breytingaskrárvernd og sjálfgefnu
skrifatakmörkununum fyrir samþykktan uppruna. Þess vegna getur aðstoðarmaðurinn stofnað reikningslykilinn og uppsetninguna
sem honum fylgir.

Þetta er örugga leiðin til að leyfa aðstoðarmanni að vinna þessa vinnu, því allt er innan glugga sem þú opnar og lokar,
allar breytingar eru skráðar og aðrar varnir Business Central gilda áfram.

Bifröst biður þig aldrei um að fara framhjá vörn. Ef aðstoðarmanni er neitað um uppsetningarbreytingu er svarið að kveikja
á uppsetningarhami og samþykkja setuna, ekki að sniðganga vörnina.

## Hver getur kveikt á honum {#who-can-turn-it-on}

Aðeins kerfisstjóri Bifröst: notandi með heimildasamstæðuna `BIFROST Full ori`, eða `SUPER`. Aðrir sem opna leiðsögnina fá
þau skilaboð að aðeins kerfisstjóri Bifröst geti stjórnað uppsetningarhami. Venjulegar leyfis- og kvótaathuganir gilda áfram um vinnu aðstoðarmannsins. Heimildasamstæðurnar eru útskýrðar í
[Heimildasamstæður og hlið](/documentation/end-customers/permissions/).

## Kveiktu á honum með leiðsögninni {#turn-it-on-with-the-wizard}

1. Opnaðu **Uppsetning Bifröst** og veldu **Aðgerðir › Hefja uppsetningarham…**. Leiðsögnin **Uppsetningarhamur** opnast.
2. **Skref 1 af 2: Uppsetningaraðgangur.** Lestu hvað uppsetningarhamur opnar (**Skrifanlegar töflur og varnir**) og
   hvaða öryggisathuganir gilda áfram. Ef fleiri forrit en Foundation eru uppsett er eigin uppsetningarsvið þeirra einnig
   talið upp hér. Veldu **Áfram**.
3. **Skref 2 af 2: Fyrirtæki og tímalengd.** Stilltu **Tímalengd**. Sjálfgefið er 2 klukkustundir; hún verður að vera meiri
   en núll og í mesta lagi 8 klukkustundir.
4. Veldu **Ljúka**. Uppsetningarhamur hefst fyrir þetta fyrirtæki og varir í þann tíma sem þú valdir. Bifröst skráir hver
   hóf hann og hvenær. Enginn sérstakur staðfestingargluggi birtist.

![Skref 1 í leiðsögn uppsetningarhams](/img/guides/is-is/setup-mode-wizard-start.png)

![Skref 2: Tímalengd valin](/img/guides/is-is/setup-mode-wizard-duration.png)

Ef þú lokar leiðsögninni án þess að velja **Ljúka** breytist ekkert. **Ljúka** samþykkir engan uppruna. Biddu hvern
aðstoðarmann að óska eftir samþykki og samþykktu hann síðan á venjulegu samþykktarsíðunni. **Á meðan uppsetningarhamur er
virkur þarf handvirkt samþykki fyrir allar nýjar setur**, jafnvel hjá notendum sem eru með samþykkisstefnuna Sjálfvirkt, og
aðeins upprunar sem þú samþykkir á meðan glugginn er opinn fá uppsetningaraðgang. Fyrri samþykki flytjast ekki yfir.
Innkomnir vefkrókar eru [undantekning](/foundation/session-approval/#setup-mode) frá þessu samþykki.

:::tip[Dæmi um fyrirmæli]
„Óskaðu eftir samþykki fyrir þessa setu aðstoðarmannsins og gefðu mér tengil til að samþykkja hana í Business Central.“
:::

Þegar þú opnar leiðsögnina á meðan uppsetningarhamur er þegar virkur sýnir hún **Virkur til** og **Tími eftir**:

![Leiðsögnin á meðan uppsetningarhamur er virkur](/img/guides/is-is/setup-mode-wizard-confirm.png)

## Hvað hann opnar {#what-it-opens}

Á meðan uppsetningarhamur er virkur getur samþykktur uppruni lesið og breytt þessum hópum uppsetningartaflna:

- **Breytingaskrá:** uppsetning breytingaskrár með töflum og reitum. Hægt er að bæta við færslum í breytingaskrá.
- **Auðkenni og sérstillingar:** eiginleikar notanda (ekki leynilegir reitir) og sérstillingar notanda.
- **Persónuupplýsingar starfsmanna:** samþykktur aðstoðarmaður getur lesið, stofnað og breytt aðstandendum starfsmanna og
  aukaheimilisföngum. Á starfsmanni nær þetta til fæðingardags, kennitölu, stéttarfélagskóða og félagsnúmers, kyns,
  bankaútibús og bankareikningsnúmers, IBAN og SWIFT-kóða, auk reita sem næmi gagna felur á starfsmanni. Á forða bætist
  aðeins kennitala við læsilega reiti; næmi gagna felur áfram aðra reiti forða. Aðstoðarmaðurinn getur lesið gildin sem
  hann breytir. Skýrar færslur reitaaðgangs, harðar hömlur og heimildir Business Central gilda áfram og eyðingarreglur
  breytast ekki. Lestu upplýsingarnar um persónugögn í fyrsta skrefinu áður en þú byrjar uppsetningarham.
- **Miðlar:** miðlar leigjanda, miðlar og tengdar miðlatöflur, og tenglar á færslur.
- **Endapunktar og þjónustur:** uppsetningartöflur tenginga og þjónusta, svo sem uppsetning Doc. Exch. þjónustu, OCR-þjónustu,
  Dataverse-tenginga og vefþjónusta.
- **Varðveisla og viðkvæmni:** uppsetning varðveislureglna, varðveislutímabil, gagnanæmi, Næmi reita og uppsetning reitavöktunar.
- **Kerfi:** skrárfærslur vinnsluraðar, setur, atburðaáskriftir, tímasett verk og afkastasnið.
- **Uppsetning Bifröst:** hópar, reitaaðgangur, undanþágur breytingaskrárverndar, uppsetning eyðinga, minni og mælaborð.
- **Notendur, aðeins lestur:** samþykktur uppruni getur lesið lista notenda til að finna þá á meðan hann setur upp
  notandauppsetningu, samþykktir, sölumenn eða Bifröst-hópa. Aðeins þessir reitir eru sendir: öryggisauðkenni notanda,
  notandanafn, fullt nafn, staða, gildistími, leyfistegund, auðkenningarnetfang, netfang tengiliðar og auðkenni forrits.
  Aldrei er hægt að stofna, breyta eða eyða notendum á þennan hátt og aðrir reitir notanda, svo sem Windows-aðgangur og
  lykilorðsstillingar, eru aldrei sendir. Skýr færsla reitaaðgangs getur áfram falið einn þessara reita fyrir notanda.
  Sá sem kallar þarf einnig lesheimild á notendur í Business Central.
- **Uppsetningargögn fyrirtækisins:** reikningslykillinn, almennir viðskipta- og vörubókunarhópar, almenn bókunaruppsetning,
  VSK-viðskipta- og vörubókunarhópar, VSK-bókunaruppsetning, greiðsluskilmálar, víddir og víddargildi, upprunakóðar og
  reikningstímabil.

Skref 1 í leiðsögninni sýnir Bifröst-hópana hér að ofan, ásamt því sem önnur uppsett forrit bæta við. Uppsetningargögn
fyrirtækisins eru eigin fjárhagsuppsetning fyrirtækisins. Glugginn opnar þau fyrir samþykktan uppruna vegna þess að
uppsetningarhamur lyftir breytingaskrárverndinni; leiðsögnin birtir þessar töflur Business Central ekki sem sérstakan hóp.
Business Central í skýinu getur áfram neitað töflu sem er bundin við staðbundnar uppsetningar, svo sem eiginleikum notanda.
Það er takmörkun pallsins og uppsetningarhamur breytir henni ekki.

**Það sem er áfram lokað:**

- Vistuð leyndarmál og innskráningarreiti er hvorki hægt að lesa né skrifa, í neinum ham.
- **Uppsetning Bifröst**, notendauppsetning Bifröst, aðgangsstýring og aðrar öryggistöflur. Notendur eru áfram lokaðir
  fyrir skrif; utan uppsetningarhams eru þeir einnig lokaðir fyrir lestur.
- Þín eigin færsla í eiginleikum notanda, þinn eigin aðgangur og hópur sem á við um þig: uppruni getur ekki veitt sjálfum sér
  meiri aðgang.
- Heimildasamstæður, bókunarhlið, samþykki upprunans, notkunarskilmálar, leyfis- og kvótaathuganir og skýrar færslur
  reitaaðgangs. Lestrartakmarkanir og gagnanæmi gilda áfram utan umfangs starfsmannagagna hér að ofan. Uppsetningarhamur
  veitir ekki heimildir í Business Central. Trúnaðarupplýsingar starfsmanna og íslensk launagögn falla utan umfangs
  Foundation; aðgangur sem önnur forrit veita fylgir reglum þeirra.

:::tip[Dæmi um fyrirmæli]
„Hvaða uppsetningu geturðu breytt í þessari setu á meðan uppsetningarhamur er virkur og hvaða töflur eru áfram lokaðar?“
:::

## Á meðan hann er virkur {#while-it-is-on}

Vefbiðlarinn sýnir stöðu fyrirtækisins. Aðstoðarmaðurinn tilkynnir **aðgang eigin setu**: þar til þú samþykkir upprunann á meðan glugginn er opinn hefur setan ekki aðgang í uppsetningarhami, jafnvel þótt hamurinn sé virkur fyrir fyrirtækið.

:::tip[Dæmi um fyrirmæli]
„Hefur þessi seta aðgang í uppsetningarham og hvenær lýkur þeim aðgangi?“
:::

- **Leyfisglugginn.** Línan Uppsetningarhamur í glugganum **Leyfi** sýnir **Virkur til** og lokatímann, annars **Óvirkur**.
- **Borði.** Samþykktum aðstoðarmanni er sagt að Bifröst sé í uppsetningu til lokatímans og að allar nýjar setur þurfi samþykki.
- **Skráning.** Allar uppsetningarbreytingar sem takast eru skráðar með töflu, notanda og setu, og venjuleg breytingaskrá og
  endurskoðunarskrár haldast. Uppsetningarhamur bætir engri eigin töflu við.
- **Önnur Bifröst-forrit.** Uppsett forrit geta leyft breytingar á eigin uppsetningu á meðan samþykkt seta hefur aðgang í uppsetningarhami. Umfang þeirra kemur fram í leiðsögninni. Þú byrjar og lýkur uppsetningarham áfram í Uppsetningu Bifröst.

![Leyfisglugginn á meðan uppsetningarhamur er virkur](/img/guides/is-is/setup-mode-banner-active.png)

:::tip[Dæmi um fyrirmæli]
„Ég hef hafið uppsetningarham. Biddu mig um að samþykkja þessa setu og stofnaðu síðan 90 daga varðveislutímabil með kóðanum SETUP-90D-IS. Ekki virkja varðveislustefnu eða eyða færslum.“
:::

![Varðveislutímabil dæmisins sem voru stofnuð í uppsetningarhami](/img/guides/is-is/setup-mode-setup-page-open-while-active.png)

## Ljúktu uppsetningarhami {#end-setup-mode}

- **Ljúktu honum núna:** opnaðu leiðsögnina, veldu **Áfram** ef þú ert í skrefi 1 og veldu **Ljúka uppsetningarham**.
  Allir upprunar missa uppsetningaraðgang strax og venjuleg samþykkisstefna notandans gildir um næstu nýju setu.
- **Láttu hann renna út:** á lokatímanum lokast glugginn sjálfkrafa, án þess að bíða eftir verki. Uppsetningaraðgangur
  endar og venjulegt samþykki tekur aftur við. Vistuð samþykkisstefna hvers notanda breyttist aldrei.

Nýr gluggi krefst nýrra samþykkja.

![Uppsetningarham lokið](/img/guides/is-is/setup-mode-end-setup-mode.png)

## Settu upp nýtt, tómt fyrirtæki {#set-up-a-new-empty-company}

Notaðu þetta þegar fyrirtækið hefur engan reikningslykil og þú vilt að aðstoðarmaðurinn undirbúi það fyrir bókhald.

1. Í Business Central stofnarðu fyrirtækið og opnar það.
2. Settu upp Bifröst ef það er ekki þegar uppsett og opnaðu síðan **Uppsetning Bifröst**.
3. Veldu **Aðgerðir › Hefja uppsetningarham…** og ljúktu leiðsögninni. Skrefin eru [hér að ofan](#turn-it-on-with-the-wizard).
4. Samþykktu setu aðstoðarmannsins á samþykktarsíðunni. Á meðan uppsetningarhamur er virkur þarf hver ný seta það samþykki.
5. Biddu aðstoðarmanninn um einn hluta uppsetningar í einu, fyrst reikningslykilinn.

   :::tip[Dæmi um fyrirmæli]
   „Uppsetningarhamur er virkur og ég hef samþykkt þessa setu. Þetta er nýtt, tómt fyrirtæki. Stofnaðu reikningslykil fyrir lítið íslenskt þjónustufyrirtæki: efnahags- og rekstrarreikninga með fyrirsögnum og samtölum. Sýndu mér listann áður en þú stofnar hann.“
   :::

6. Biddu næst um bókunarhópa og VSK-uppsetningu.

   :::tip[Dæmi um fyrirmæli]
   „Stofnaðu almenna viðskipta- og vörubókunarhópa, almenna bókunaruppsetningu og VSK-bókunaruppsetningu fyrir 24% og 11% VSK og notaðu reikningana sem þú varst að stofna.“
   :::

7. Biddu síðan um greiðsluskilmála og vídd.

   :::tip[Dæmi um fyrirmæli]
   „Stofnaðu greiðsluskilmála með 14 og 30 dögum og víddina DEPARTMENT með gildunum ADMIN og SALES.“
   :::

8. Biddu að lokum aðstoðarmanninn að athuga uppsetninguna og bóka eina prufulínu í færslubók sem er síðan bakfærð.

   :::tip[Dæmi um fyrirmæli]
   „Athugaðu hvort uppsetningin nægi til að bóka, bókaðu síðan eina prufulínu í færslubók og bakfærðu hana.“
   :::

Dæmin nota lítið íslenskt þjónustufyrirtæki, með 24% og 11% VSK, og tilbúna kóða (`DEPARTMENT`, `ADMIN`, `SALES`). Sýndu
listann og bíddu eftir jái áður en aðstoðarmaðurinn stofnar reikningana.

## Þegar svarið er nei {#when-it-says-no}

| Það sem þú sérð | Hvað á að gera |
|---|---|
| „Aðeins stjórnandi Bifröst getur stjórnað uppsetningarham.“ | Biddu notanda með `BIFROST Full ori` eða `SUPER` að kveikja á honum. |
| „Tímalengd uppsetningarhams verður að vera meiri en núll og ekki lengri en 8 klukkustundir.“ | Sláðu inn **Tímalengd** sem er meiri en núll og í mesta lagi 8 klukkustundir. |
| Aðstoðarmaður tilkynnir að uppsetningarbreyting sé ekki leyfð | Kveiktu á uppsetningarhami og samþykktu upprunann á meðan glugginn er opinn. |
| Aðstoðarmanni í nýju fyrirtæki er neitað um breytingar á reikningslyklinum eða annarri uppsetningu fyrirtækisins | Kveiktu á uppsetningarhami og samþykktu setuna. |
| Aðstoðarmanni er neitað þótt uppsetningarhamur sé virkur | Uppruninn var samþykktur áður en glugginn hófst, eða glugganum er lokið: láttu aðstoðarmanninn óska eftir samþykki aftur og samþykktu það. |
| Töflu er neitað þótt uppsetningarhamur sé virkur | Hún gæti verið á listanum yfir lokaðar töflur hér að ofan, eða bundin við staðbundnar uppsetningar. |
| „Uppsetningarhamur getur ekki breytt þinni eigin færslu í eiginleikum notanda…“ | Biddu annan kerfisstjóra að breyta þínum eigin aðgangi. |

![Villan þegar tímalengd er yfir 8 klukkustundir](/img/guides/is-is/setup-mode-refusal-points-to-setup-mode.png)

:::tip[Dæmi um fyrirmæli]
„Þér var neitað um uppsetningarbreytingu. Athugaðu samþykki þessarar setu og aðgang hennar í uppsetningarham og útskýrðu hvað ég ætti að gera næst.“
:::

## Uppsetningarhamur og þvinguð skrif {#setup-mode-and-forcing-a-write}

Hægt er að sniðganga sumar varnir fyrir ein skrif í einu, en það gera þróunaraðilar. Bifröst biður þig aldrei um það.
Uppsetningarhamur er ráðlagða leiðin: hann er bundinn við fyrirtæki og tíma, þú samþykkir hvern uppruna og allt er skráð.

## Næsta skref {#next-step}

Opnaðu **Uppsetning Bifröst**, veldu **Hefja uppsetningarham…** og stilltu tímalengdina eftir verkefninu. Sjá einnig
[Hvað fulltrúar lesa og breyta](/documentation/end-customers/data-access/) og hjálpina fyrir **Uppsetning Bifröst**.
