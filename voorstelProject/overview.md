# Esmée Boerderij Diertjes
### Overzicht
Mijn zus en mijn nichtje hebben een hobbyfokkerij in Duitse reuzen en om beter overzicht te kunnen houden over de gegevens van de ouderdieren en hun kleintjes, hebben ze gevraagd of ik iets kan programmeren. Ik zou graag een mobiele app maken die de mogelijkheid heeft om alles overzichtelijk en gestructureerd bij te houden maar die ook de optie biedt meldingen te versturen van bv. herinneringen, taken of afspraken voor een optimaal welzijn van de dieren. Denk aan vaccinaties, mijtbestrijdende middelen, laatst toegediende medicijnen, tandgegevens, geboortedatums, het gewicht van de dieren enz.

## Product
Voor dit product heb ik al een aantal pagina's bedacht en foto's gegenereerd. Het begint uiteraard met een loginpagina, gevolgd door de index. Daar kun je kiezen om naar 'Mijn Konijnen' of 'Notities' te gaan, of om je 'Profiel' te openen. Bij 'Mijn Konijnen' kun je al je beestjes zien en ook toevoegen. Als je op een konijn tikt, kom je op zijn of haar pagina. Daar zie je knoppen voor medische gegevens, identificatie, de stamboom en notities.

Als je teruggaat naar de index en doorgaat naar 'Mijn Profiel', kun je je eigen gegevens bekijken of aanpassen.

## Pagina's
- Login
- Indexpagina
- Mijn Konijnen
- Konijn toevoegen
- Konijn (naam)
- Medisch
- Stamboom
- Identificatie
- Notities
- Mijn Profiel

![Voorbeeld](./assets/voorbeeld.jpg)
![Voorbeeld](./assets/a4753591-df65-40f5-a49f-1f6d56656fea.txt)

## Expo-features en vereisten uit opdracht 2
- **expo-image-picker**: een foto van een konijn toevoegen (identificatie, stamboom)
- **expo-notifications**: herinnering voor een volgende vaccinatie of behandeling
- **expo-camera**: zelf photos trekken en toevoegen

Dynamische route: `app/konijnen/[id].tsx`, waarbij het konijn-ID als parameter wordt doorgegeven aan het detail-, medisch-, stamboom- en notitiescherm.

```
app/
  login.tsx
  index.tsx
  konijnen/
    index.tsx        (Mijn Konijnen)
    toevoegen.tsx
    [id]/
      index.tsx      (Konijn)
      medisch.tsx
      stamboom.tsx
      identificatie.tsx
  notities.tsx
  profiel.tsx
```
### Welke data in Supabase en welke in AsyncStorage?

Supabase: gebruikersaccounts, konijnen, medische gegevens (vaccinaties, medicijnen, gewicht, tanden), stamboom, identificatie, notities en foto’s (Storage). Dit is data die bewaard moet blijven en op meerdere toestellen beschikbaar moet zijn.

AsyncStorage: kleine lokale zaken, zoals voorkeuren, een niet-afgewerkt formulier, de laatst bekeken filter of een tijdelijke cache voor offline gebruik.

## Conclusie
Volgens mijn zus en andere eigenaars van hobbyfokkerijen is er behoefte aan een app zoals deze. Veel van hun administratie gebeurt nog op papier of in verouderde software. Als dit project goed uitpakt, zou ik de app ook graag op de markt willen brengen.

## Post Edit

Ik heb de volgende Expo functies toegevoegd in de add.tsx:
- DateTimePicker
- Picker

### useGlobalSearchParams
Ik heb besloten om gebruik te maken van useGlobalSearchParams in de plaats van useLocalSearchParams voor het 'gemakkelijker' te maken om params (id) bij te houden. Tijdens het openen van andere detail pagina's.

## Modals
https://youtu.be/gNzuJVRmyDk?si=_fjhRlTM13dfG9IG deze dame heeft mij realitief makkelijk geleert om modals te maken.