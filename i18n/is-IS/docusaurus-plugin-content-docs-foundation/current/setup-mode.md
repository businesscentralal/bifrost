---
id: setup-mode
title: "Uppsetningarhamur"
sidebar_label: "Uppsetningarhamur"
sidebar_position: 3
description: "Fyrir stjórnendur Bifröst: kveiktu tímabundið á uppsetningarhami svo samþykktir upprunar geti hjálpað til við uppsetningu, sjáðu hvað hann opnar og hvernig honum lýkur."
---

# Uppsetningarhamur

Þessi síða er fyrir stjórnanda Bifröst sem vill að gervigreindaraðstoðarmaður hjálpi til við að setja Bifröst upp. Eftir
lesturinn veistu hvernig þú kveikir tímabundið á **uppsetningarhami**, hvaða uppsetningartöflur hann opnar, hvaða
athuganir gilda áfram og hvernig þú slekkur á honum aftur.

Sjá [Samþykktu setu aðstoðarmannsins](/foundation/session-approval/) til að fá samþykkistengil, yfirfara upprunann og samþykkja hann í Business Central.

## Hvað er uppsetningarhamur? {#what-setup-mode-is}

Uppsetningarhamur er **tímabundinn gluggi fyrir eitt fyrirtæki**. Stjórnandi kveikir á honum og velur hve lengi hann
varir, og á meðan mega samþykktir upprunar breyta uppsetningu Bifröst sjálfrar: töflunum þar sem breytingaskrárstillingar,
varðveisla, reitavernd og aðrar stillingar eru vistaðar, sjá [hér að neðan](#what-it-opens). Þetta er örugga leiðin til að
leyfa aðstoðarmanni að vinna uppsetningarvinnu, því allt er innan glugga sem þú opnar og lokar, allar breytingar eru skráðar og
aðrar varnir Business Central gilda áfram.

Bifröst biður þig aldrei um að fara framhjá vörn. Ef aðstoðarmanni er neitað um uppsetningarbreytingu er svarið að kveikja
á uppsetningarhami, ekki að sniðganga vörnina.

## Hver getur kveikt á honum {#who-can-turn-it-on}

Aðeins stjórnandi Bifröst: notandi með heimildasamstæðuna `BIFROST Full ori`, eða `SUPER`. Aðrir sem opna leiðsögnina fá
þau skilaboð að aðeins stjórnandi Bifröst geti stjórnað uppsetningarhami. Venjulegar leyfis- og kvótaathuganir gilda áfram um vinnu aðstoðarmannsins. Heimildasamstæðurnar eru útskýrðar í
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

Þegar þú opnar leiðsögnina á meðan uppsetningarhamur er þegar virkur sýnir hún **Virkur til** og **Tími eftir**:

![Leiðsögnin á meðan uppsetningarhamur er virkur](/img/guides/is-is/setup-mode-wizard-confirm.png)

## Hvað hann opnar {#what-it-opens}

Á meðan uppsetningarhamur er virkur getur samþykktur uppruni lesið og breytt þessum hópum uppsetningartaflna:

- **Breytingaskrá:** uppsetning breytingaskrár með töflum og reitum. Hægt er að bæta við færslum í breytingaskrá.
- **Auðkenni og sérstillingar:** eiginleikar notanda (ekki leynilegir reitir) og sérstillingar notanda.
- **Miðlar:** miðlar leigjanda, miðlar og tengdar miðlatöflur, og tenglar á færslur.
- **Endapunktar og þjónustur:** uppsetningartöflur tenginga og þjónusta, svo sem uppsetning Doc. Exch. þjónustu, OCR-þjónustu,
  Dataverse-tenginga og vefþjónusta.
- **Varðveisla og viðkvæmni:** uppsetning varðveislureglna, varðveislutímabil, gagnanæmi, Næmi reita og uppsetning reitavöktunar.
- **Kerfi:** færslur verkraðaskrár, setur, atburðaáskriftir, tímasett verk og afkastasnið.
- **Uppsetning Bifröst:** hópar, reitaaðgangur, undanþágur breytingaskrárverndar, uppsetning eyðinga, minni og mælaborð.

Tæmandi og núverandi listi er alltaf sýndur í skrefi 1 í leiðsögninni, ásamt því sem önnur uppsett forrit bæta við. Business
Central í skýinu getur áfram neitað töflu sem er bundin við staðbundnar uppsetningar, svo sem eiginleikum notanda. Það er
takmörkun pallsins og uppsetningarhamur breytir henni ekki.

**Það sem er áfram lokað:**

- Vistuð leyndarmál og innskráningarreiti er hvorki hægt að lesa né skrifa, í neinum ham.
- **Uppsetning Bifröst**, notendauppsetning Bifröst, notendur, aðgangsstýring og aðrar öryggistöflur.
- Þín eigin færsla í eiginleikum notanda, þinn eigin aðgangur og hópur sem á við um þig: uppruni getur ekki veitt sjálfum sér
  meiri aðgang.
- Heimildasamstæður, bókunarhlið, samþykki upprunans, notkunarskilmálar, leyfis- og kvótaathuganir, lestrartakmarkanir,
  gagnanæmi og skýrar færslur reitaaðgangs. Uppsetningarhamur slakar ekki á þeim.

## Á meðan hann er virkur {#while-it-is-on}

Vefbiðlarinn sýnir stöðu fyrirtækisins. Aðstoðarmaðurinn tilkynnir **aðgang eigin setu**: þar til þú samþykkir upprunann á meðan glugginn er opinn hefur setan ekki aðgang í uppsetningarhami, jafnvel þótt hamurinn sé virkur fyrir fyrirtækið.

- **Leyfisglugginn.** Línan Uppsetningarhamur í glugganum **Leyfi** sýnir **Virkur til** og lokatímann, annars **Óvirkur**.
- **Borði.** Samþykktum aðstoðarmanni er sagt að Bifröst sé í uppsetningu til lokatímans og að allar nýjar setur þurfi samþykki.
- **Skráning.** Allar uppsetningarbreytingar sem takast eru skráðar með töflu, notanda og setu, og venjuleg breytingaskrá og
  endurskoðunarskrár haldast. Uppsetningarhamur bætir engri eigin töflu við.
- **Önnur Bifröst-forrit.** Uppsett forrit geta leyft breytingar á eigin uppsetningu á meðan samþykkt seta hefur aðgang í uppsetningarhami. Umfang þeirra kemur fram í leiðsögninni. Þú byrjar og lýkur uppsetningarham áfram í Uppsetningu Bifröst.

![Leyfisglugginn á meðan uppsetningarhamur er virkur](/img/guides/is-is/setup-mode-banner-active.png)

![Varðveislutímabil dæmisins sem voru stofnuð í uppsetningarhami](/img/guides/is-is/setup-mode-setup-page-open-while-active.png)

## Ljúktu uppsetningarhami {#end-setup-mode}

- **Ljúktu honum núna:** opnaðu leiðsögnina, veldu **Áfram** ef þú ert í skrefi 1 og veldu **Ljúka uppsetningarham**.
  Allir upprunar missa uppsetningaraðgang strax og venjuleg samþykkisstefna notandans gildir um næstu nýju setu.
- **Láttu hann renna út:** á lokatímanum lokast glugginn sjálfkrafa, án þess að bíða eftir verki. Uppsetningaraðgangur
  endar og venjulegt samþykki tekur aftur við. Vistuð samþykkisstefna hvers notanda breyttist aldrei.

Nýr gluggi krefst nýrra samþykkja.

![Uppsetningarham lokið](/img/guides/is-is/setup-mode-end-setup-mode.png)

## Þegar svarið er nei {#when-it-says-no}

| Það sem þú sérð | Hvað á að gera |
|---|---|
| „Aðeins stjórnandi Bifröst getur stjórnað uppsetningarham.“ | Biddu notanda með `BIFROST Full ori` eða `SUPER` að kveikja á honum. |
| „Tímalengd uppsetningarhams verður að vera meiri en núll og ekki lengri en 8 klukkustundir.“ | Sláðu inn **Tímalengd** sem er meiri en núll og í mesta lagi 8 klukkustundir. |
| Aðstoðarmaður tilkynnir að uppsetningarbreyting sé ekki leyfð | Kveiktu á uppsetningarhami og samþykktu upprunann á meðan glugginn er opinn. |
| Aðstoðarmanni er neitað þótt uppsetningarhamur sé virkur | Uppruninn var samþykktur áður en glugginn hófst, eða glugganum er lokið: láttu aðstoðarmanninn óska eftir samþykki aftur og samþykktu það. |
| Töflu er neitað þótt uppsetningarhamur sé virkur | Hún gæti verið á listanum yfir lokaðar töflur hér að ofan, eða bundin við staðbundnar uppsetningar. |
| „Uppsetningarhamur getur ekki breytt þinni eigin færslu í eiginleikum notanda…“ | Biddu annan stjórnanda að breyta þínum eigin aðgangi. |

![Villan þegar tímalengd er yfir 8 klukkustundir](/img/guides/is-is/setup-mode-refusal-points-to-setup-mode.png)

## Uppsetningarhamur og þvinguð skrif {#setup-mode-and-forcing-a-write}

Hægt er að sniðganga sumar varnir fyrir ein skrif í einu, en það gera þróunaraðilar. Bifröst biður þig aldrei um það.
Uppsetningarhamur er ráðlagða leiðin: hann er bundinn við fyrirtæki og tíma, þú samþykkir hvern uppruna og allt er skráð.

## Dæmi um fyrirspurnir {#example-prompts}

Biddu tengdan gervigreindaraðstoðarmann um verkið á venjulegu máli. Fyrir dæmið um varðveislu skaltu fyrst hefja uppsetningarham og samþykkja setuna þegar þess er óskað. Veldu ónotaðan kóða; dæmið stofnar varðveislutímabil án þess að virkja varðveislustefnu eða eyða færslum.

- „Hefur þessi seta aðgang í uppsetningarhami og hvenær lýkur þeim aðgangi?“
- „Ég hef hafið uppsetningarham. Biddu mig um að samþykkja þessa setu og stofnaðu síðan 90 daga varðveislutímabil með kóðanum SETUP-90D-IS. Ekki virkja varðveislustefnu eða eyða færslum.“
- „Þér var neitað um uppsetningarbreytingu. Athugaðu samþykki þessarar setu og aðgang hennar í uppsetningarhami og útskýrðu hvað ég ætti að gera næst.“

## Næsta skref {#next-step}

Opnaðu **Uppsetning Bifröst**, veldu **Hefja uppsetningarham…** og stilltu tímalengdina eftir verkefninu. Sjá einnig
[Hvað fulltrúar lesa og breyta](/documentation/end-customers/data-access/) og hjálpina fyrir **Uppsetning Bifröst**.
