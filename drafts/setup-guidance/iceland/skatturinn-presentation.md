# Confirmed Skatturinn row → catalogue presentation

Presentation-only split authorized by [the Architect, 13 December 2026](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7679640951). The original confirmed bilingual packet remains in en-US.md / is-IS.md. No schema limit changes.

## en

| Confirmed packet field | Original confirmed text | Published representation |
| --- | --- | --- |
| value | Skatturinn web service passwords: VAT Password (virðisaukaskattur), Payroll Password (staðgreiðsla) and Capital Income Tax Password (fjármagnstekjuskattur) | Skatturinn VAT Password (virðisaukaskattur); Skatturinn Payroll Password (staðgreiðsla); Skatturinn Capital Income Tax Password (fjármagnstekjuskattur) |
| whose | Skatturinn (the Directorate of Internal Revenue, RSK). Test and Live each have their own passwords. | Unchanged in all three rows: Skatturinn (the Directorate of Internal Revenue, RSK). Test and Live each have their own passwords. |
| whoAtCustomer | Business Central administrator | Unchanged in all three rows: Business Central administrator |
| askFor | The password of each web service for the environment chosen in Skatturinn Client Type, entered with Set VAT Password, Set Payroll Password and Set Capital Income Tax Password. Start with Test. The kennitala is Registration No. on Company Information, not a password on this page. When the capital income tax password is not stored, the payroll password is used. | The VAT Password for the environment chosen in Skatturinn Client Type, entered with Set VAT Password.; The Payroll Password for the environment chosen in Skatturinn Client Type, entered with Set Payroll Password.; The Capital Income Tax Password for the environment chosen in Skatturinn Client Type, entered with Set Capital Income Tax Password. |

Shared prose beside the table (preserves environment, kennitala and fallback facts):

Skatturinn Test and Live each have their own passwords. Start with **Test**. The kennitala is **Registration No.** on **Company Information**, not a password on this page. When the capital income tax password is not stored, the payroll password is used.

## is

| Confirmed packet field | Original confirmed text | Published representation |
| --- | --- | --- |
| value | Lykilorð vefþjónustu Skattsins: VSK lykilorð (virðisaukaskattur), Staðgreiðslu lykilorð (staðgreiðsla) og Lykilorð fjármagnstekjuskatts (fjármagnstekjuskattur) | VSK lykilorð Skattsins (virðisaukaskattur); Staðgreiðslu lykilorð Skattsins (staðgreiðsla); Lykilorð fjármagnstekjuskatts hjá Skattinum (fjármagnstekjuskattur) |
| whose | Skatturinn (Ríkisskattstjóri, RSK). Prófun og Raun hafa hvort sitt lykilorð. | Unchanged in all three rows: Skatturinn (Ríkisskattstjóri, RSK). Prófun og Raun hafa hvort sitt lykilorð. |
| whoAtCustomer | Kerfisstjóri Business Central | Unchanged in all three rows: Kerfisstjóri Business Central |
| askFor | Lykilorð hverrar vefþjónustu fyrir umhverfið sem valið er í Tegund biðlara Skattsins, skráð með Skrá VSK lykilorð, Skrá staðgreiðslu lykilorð og Skrá lykilorð fjármagnstekjuskatts. Byrjaðu á Prófun. Kennitalan er Kennitala í Fyrirtækjaupplýsingum, ekki lykilorð á þessari síðu. Sé lykilorð fjármagnstekjuskatts ekki geymt er staðgreiðslulykilorðið notað. | VSK lykilorð fyrir umhverfið sem valið er í Tegund biðlara Skattsins, skráð með Skrá VSK lykilorð.; Staðgreiðslu lykilorð fyrir umhverfið sem valið er í Tegund biðlara Skattsins, skráð með Skrá staðgreiðslu lykilorð.; Lykilorð fjármagnstekjuskatts fyrir umhverfið sem valið er í Tegund biðlara Skattsins, skráð með Skrá lykilorð fjármagnstekjuskatts. |

Shared prose beside the table (preserves environment, kennitala and fallback facts):

Prófun og Raun hjá Skattinum hafa hvort sitt lykilorð. Byrjaðu á **Prófun**. Kennitalan er **Kennitala** í **Fyrirtækjaupplýsingum**, ekki lykilorð á þessari síðu. Sé lykilorð fjármagnstekjuskatts ekki geymt er staðgreiðslulykilorðið notað.

