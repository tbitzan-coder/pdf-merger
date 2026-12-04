const input = document.getElementById("file-input");
const list = document.getElementById("file-list");
const count = document.getElementById("file-count");
const mergeButton = document.getElementById("merge-button");
const clearButton = document.getElementById("clear-button");
const status = document.getElementById("status");
const outputName = document.getElementById("output-name");
const blankPagesOption = document.getElementById("insert-blank-pages");
const contentsOption = document.getElementById("add-contents-page");
const contentsHeadingField = document.getElementById("contents-heading-field");
const contentsHeadingInput = document.getElementById("contents-heading");
const appLanguage = document.getElementById("app-language");

const LANG = {
  en: {
    subtitle:"Private. Simple. On your device.", privacyTitle:"Your files stay on this device", privacyText:"PDFs are merged in your browser. Nothing is uploaded.",
    documents:"Your documents", file:"file", files:"files", addFiles:"Add PDF files", selectMultiple:"Select multiple documents at once", reorderHint:"Drag the handle to change the order. The arrows are available as an alternative.", clear:"Clear selection", empty:"No PDFs selected yet.", options:"Options",
    blankTitle:"Insert a blank page after each document", blankText:"Useful for keeping documents separated when printing double-sided.", contentsTitle:"Add a contents page at the beginning", contentsText:"Creates a front page listing the included PDF filenames in their final order.",
    frontHeading:"Front page heading", headingPlaceholder:"Documents included", headingHint:"Leave empty to use “Documents included”.", outputFilename:"Output filename", merge:"Merge PDFs", initialStatus:"Add at least two PDF files to begin.", offlineNote:"Works offline after the first successful load. No account, ads or cloud storage.", appLanguage:"App language",
    drag:"Drag to reorder", moveUp:"Move up", moveDown:"Move down", remove:"Remove", ready:"Ready to merge. The order above will be used.",
    merging:"Merging locally…", creatingContents:"Creating contents page…", processing:"Processing {i} of {n}: {name}", done:"Done — {n} PDFs merged{extra}. Your download should begin now.",
    extraContents:"contents page", extraBlank:"blank separator pages", engineError:"PDF engine not available. Connect to the internet once, reload, then try again.",
    fontError:"The font support library could not be loaded. Please reconnect and reload the app.", regularFontError:"Could not load the regular font.", boldFontError:"Could not load the bold font.",
    encrypted:"One of the PDFs appears to be password-protected. Remove its protection first.", mergeError:"Could not merge the PDFs. One may be damaged or use unsupported encryption."
  },
  de: {
    subtitle:"Privat. Einfach. Auf deinem Gerät.", privacyTitle:"Deine Dateien bleiben auf diesem Gerät", privacyText:"PDFs werden direkt im Browser zusammengefügt. Es wird nichts hochgeladen.", documents:"Deine Dokumente", file:"Datei", files:"Dateien", addFiles:"PDF-Dateien hinzufügen", selectMultiple:"Mehrere Dokumente gleichzeitig auswählen", reorderHint:"Am Griff ziehen, um die Reihenfolge zu ändern. Alternativ die Pfeile verwenden.", clear:"Auswahl leeren", empty:"Noch keine PDFs ausgewählt.", options:"Optionen", blankTitle:"Nach jedem Dokument eine leere Seite einfügen", blankText:"Praktisch, um Dokumente beim beidseitigen Drucken voneinander zu trennen.", contentsTitle:"Ein Inhaltsverzeichnis am Anfang hinzufügen", contentsText:"Erstellt eine erste Seite mit den PDF-Dateinamen in der gewählten Reihenfolge.", frontHeading:"Überschrift der ersten Seite", headingPlaceholder:"Enthaltene Dokumente", headingHint:"Leer lassen für „Enthaltene Dokumente“.", outputFilename:"Dateiname der Ausgabe", merge:"PDFs zusammenfügen", initialStatus:"Füge mindestens zwei PDF-Dateien hinzu.", offlineNote:"Nach dem ersten Laden offline nutzbar. Kein Konto, keine Werbung, kein Cloud-Speicher.", appLanguage:"App-Sprache", drag:"Zum Sortieren ziehen", moveUp:"Nach oben", moveDown:"Nach unten", remove:"Entfernen", ready:"Bereit. Die obige Reihenfolge wird übernommen.", merging:"Wird lokal zusammengefügt…", creatingContents:"Inhaltsverzeichnis wird erstellt…", processing:"Verarbeite {i} von {n}: {name}", done:"Fertig — {n} PDFs zusammengefügt{extra}. Der Download sollte jetzt starten.", extraContents:"Inhaltsverzeichnis", extraBlank:"leere Trennseiten", engineError:"PDF-Modul nicht verfügbar. Bitte einmal mit dem Internet verbinden, neu laden und erneut versuchen.", fontError:"Die Schriftbibliothek konnte nicht geladen werden. Bitte erneut verbinden und die App neu laden.", regularFontError:"Die normale Schrift konnte nicht geladen werden.", boldFontError:"Die fette Schrift konnte nicht geladen werden.", encrypted:"Eine der PDFs scheint passwortgeschützt zu sein. Bitte entferne zuerst den Schutz.", mergeError:"Die PDFs konnten nicht zusammengefügt werden. Eine Datei ist möglicherweise beschädigt oder verwendet eine nicht unterstützte Verschlüsselung."},
  fr: {
    subtitle:"Privé. Simple. Sur votre appareil.", privacyTitle:"Vos fichiers restent sur cet appareil", privacyText:"Les PDF sont fusionnés dans votre navigateur. Rien n’est envoyé.", documents:"Vos documents", file:"fichier", files:"fichiers", addFiles:"Ajouter des fichiers PDF", selectMultiple:"Sélectionnez plusieurs documents à la fois", reorderHint:"Faites glisser la poignée pour modifier l’ordre. Vous pouvez aussi utiliser les flèches.", clear:"Tout effacer", empty:"Aucun PDF sélectionné.", options:"Options", blankTitle:"Insérer une page blanche après chaque document", blankText:"Utile pour séparer les documents lors d’une impression recto verso.", contentsTitle:"Ajouter une page de sommaire au début", contentsText:"Crée une première page listant les noms des fichiers PDF dans leur ordre final.", frontHeading:"Titre de la première page", headingPlaceholder:"Documents inclus", headingHint:"Laissez vide pour utiliser « Documents inclus ».", outputFilename:"Nom du fichier de sortie", merge:"Fusionner les PDF", initialStatus:"Ajoutez au moins deux fichiers PDF pour commencer.", offlineNote:"Fonctionne hors ligne après le premier chargement. Sans compte, publicité ni stockage cloud.", appLanguage:"Langue de l’application", drag:"Faire glisser pour réorganiser", moveUp:"Monter", moveDown:"Descendre", remove:"Supprimer", ready:"Prêt. L’ordre ci-dessus sera utilisé.", merging:"Fusion locale en cours…", creatingContents:"Création du sommaire…", processing:"Traitement de {i} sur {n} : {name}", done:"Terminé — {n} PDF fusionnés{extra}. Le téléchargement devrait commencer.", extraContents:"page de sommaire", extraBlank:"pages blanches de séparation", engineError:"Le moteur PDF est indisponible. Connectez-vous à Internet, rechargez la page et réessayez.", fontError:"La bibliothèque de polices n’a pas pu être chargée. Reconnectez-vous et rechargez l’application.", regularFontError:"Impossible de charger la police normale.", boldFontError:"Impossible de charger la police grasse.", encrypted:"Un PDF semble protégé par mot de passe. Veuillez d’abord retirer sa protection.", mergeError:"Impossible de fusionner les PDF. Un fichier est peut-être endommagé ou utilise un chiffrement non pris en charge."},
  es: {
    subtitle:"Privado. Sencillo. En tu dispositivo.", privacyTitle:"Tus archivos permanecen en este dispositivo", privacyText:"Los PDF se combinan en tu navegador. No se sube nada.", documents:"Tus documentos", file:"archivo", files:"archivos", addFiles:"Añadir archivos PDF", selectMultiple:"Selecciona varios documentos a la vez", reorderHint:"Arrastra el asa para cambiar el orden. También puedes usar las flechas.", clear:"Borrar selección", empty:"Todavía no hay PDF seleccionados.", options:"Opciones", blankTitle:"Insertar una página en blanco después de cada documento", blankText:"Útil para separar documentos al imprimir a doble cara.", contentsTitle:"Añadir una página de índice al principio", contentsText:"Crea una primera página con los nombres de los archivos PDF en su orden final.", frontHeading:"Título de la primera página", headingPlaceholder:"Documentos incluidos", headingHint:"Déjalo vacío para usar «Documentos incluidos».", outputFilename:"Nombre del archivo de salida", merge:"Combinar PDF", initialStatus:"Añade al menos dos archivos PDF para empezar.", offlineNote:"Funciona sin conexión tras la primera carga. Sin cuenta, anuncios ni almacenamiento en la nube.", appLanguage:"Idioma de la aplicación", drag:"Arrastrar para reordenar", moveUp:"Subir", moveDown:"Bajar", remove:"Eliminar", ready:"Listo. Se utilizará el orden indicado.", merging:"Combinando localmente…", creatingContents:"Creando el índice…", processing:"Procesando {i} de {n}: {name}", done:"Hecho: {n} PDF combinados{extra}. La descarga debería comenzar ahora.", extraContents:"página de índice", extraBlank:"páginas separadoras en blanco", engineError:"El motor PDF no está disponible. Conéctate a Internet, recarga e inténtalo de nuevo.", fontError:"No se pudo cargar la biblioteca de fuentes. Vuelve a conectarte y recarga la aplicación.", regularFontError:"No se pudo cargar la fuente normal.", boldFontError:"No se pudo cargar la fuente negrita.", encrypted:"Uno de los PDF parece estar protegido con contraseña. Elimina primero la protección.", mergeError:"No se pudieron combinar los PDF. Puede que un archivo esté dañado o use un cifrado no compatible."},
  it: {
    subtitle:"Privato. Semplice. Sul tuo dispositivo.", privacyTitle:"I tuoi file restano su questo dispositivo", privacyText:"I PDF vengono uniti nel browser. Non viene caricato nulla.", documents:"I tuoi documenti", file:"file", files:"file", addFiles:"Aggiungi file PDF", selectMultiple:"Seleziona più documenti contemporaneamente", reorderHint:"Trascina la maniglia per cambiare l’ordine. In alternativa usa le frecce.", clear:"Svuota selezione", empty:"Nessun PDF selezionato.", options:"Opzioni", blankTitle:"Inserisci una pagina vuota dopo ogni documento", blankText:"Utile per separare i documenti nella stampa fronte-retro.", contentsTitle:"Aggiungi un indice all’inizio", contentsText:"Crea una prima pagina con i nomi dei file PDF nell’ordine finale.", frontHeading:"Titolo della prima pagina", headingPlaceholder:"Documenti inclusi", headingHint:"Lascia vuoto per usare “Documenti inclusi”.", outputFilename:"Nome del file finale", merge:"Unisci PDF", initialStatus:"Aggiungi almeno due file PDF per iniziare.", offlineNote:"Funziona offline dopo il primo caricamento. Nessun account, pubblicità o cloud.", appLanguage:"Lingua dell’app", drag:"Trascina per riordinare", moveUp:"Sposta su", moveDown:"Sposta giù", remove:"Rimuovi", ready:"Pronto. Verrà usato l’ordine mostrato.", merging:"Unione locale in corso…", creatingContents:"Creazione dell’indice…", processing:"Elaborazione di {i} di {n}: {name}", done:"Completato — {n} PDF uniti{extra}. Il download dovrebbe iniziare ora.", extraContents:"pagina indice", extraBlank:"pagine vuote di separazione", engineError:"Motore PDF non disponibile. Connettiti a Internet, ricarica e riprova.", fontError:"Impossibile caricare la libreria dei caratteri. Riconnettiti e ricarica l’app.", regularFontError:"Impossibile caricare il carattere normale.", boldFontError:"Impossibile caricare il carattere grassetto.", encrypted:"Uno dei PDF sembra protetto da password. Rimuovi prima la protezione.", mergeError:"Impossibile unire i PDF. Un file potrebbe essere danneggiato o usare una crittografia non supportata."},
  nl: {
    subtitle:"Privé. Eenvoudig. Op je apparaat.", privacyTitle:"Je bestanden blijven op dit apparaat", privacyText:"PDF’s worden in je browser samengevoegd. Er wordt niets geüpload.", documents:"Je documenten", file:"bestand", files:"bestanden", addFiles:"PDF-bestanden toevoegen", selectMultiple:"Selecteer meerdere documenten tegelijk", reorderHint:"Sleep het handvat om de volgorde te wijzigen. Je kunt ook de pijlen gebruiken.", clear:"Selectie wissen", empty:"Nog geen PDF’s geselecteerd.", options:"Opties", blankTitle:"Voeg na elk document een lege pagina toe", blankText:"Handig om documenten gescheiden te houden bij dubbelzijdig afdrukken.", contentsTitle:"Voeg vooraan een inhoudspagina toe", contentsText:"Maakt een voorpagina met de PDF-bestandsnamen in de uiteindelijke volgorde.", frontHeading:"Titel van de voorpagina", headingPlaceholder:"Opgenomen documenten", headingHint:"Laat leeg om ‘Opgenomen documenten’ te gebruiken.", outputFilename:"Naam van het uitvoerbestand", merge:"PDF’s samenvoegen", initialStatus:"Voeg minstens twee PDF-bestanden toe om te beginnen.", offlineNote:"Werkt offline na de eerste keer laden. Geen account, advertenties of cloudopslag.", appLanguage:"App-taal", drag:"Slepen om te sorteren", moveUp:"Omhoog", moveDown:"Omlaag", remove:"Verwijderen", ready:"Klaar. De bovenstaande volgorde wordt gebruikt.", merging:"Lokaal samenvoegen…", creatingContents:"Inhoudspagina maken…", processing:"Bezig met {i} van {n}: {name}", done:"Klaar — {n} PDF’s samengevoegd{extra}. De download begint zo.", extraContents:"inhoudspagina", extraBlank:"lege scheidingspagina’s", engineError:"PDF-engine niet beschikbaar. Maak verbinding met internet, laad opnieuw en probeer het nog eens.", fontError:"De lettertypebibliotheek kon niet worden geladen. Maak opnieuw verbinding en laad de app opnieuw.", regularFontError:"Normaal lettertype kon niet worden geladen.", boldFontError:"Vet lettertype kon niet worden geladen.", encrypted:"Een van de PDF’s lijkt met een wachtwoord beveiligd. Verwijder eerst de beveiliging.", mergeError:"De PDF’s konden niet worden samengevoegd. Een bestand is mogelijk beschadigd of gebruikt niet-ondersteunde versleuteling."},
  pl: {
    subtitle:"Prywatnie. Prosto. Na Twoim urządzeniu.", privacyTitle:"Twoje pliki pozostają na tym urządzeniu", privacyText:"Pliki PDF są łączone w przeglądarce. Nic nie jest przesyłane.", documents:"Twoje dokumenty", file:"plik", files:"pliki", addFiles:"Dodaj pliki PDF", selectMultiple:"Wybierz kilka dokumentów naraz", reorderHint:"Przeciągnij uchwyt, aby zmienić kolejność. Możesz też użyć strzałek.", clear:"Wyczyść wybór", empty:"Nie wybrano jeszcze żadnych plików PDF.", options:"Opcje", blankTitle:"Wstaw pustą stronę po każdym dokumencie", blankText:"Przydatne do oddzielania dokumentów podczas drukowania dwustronnego.", contentsTitle:"Dodaj stronę ze spisem treści na początku", contentsText:"Tworzy stronę tytułową z nazwami plików PDF w końcowej kolejności.", frontHeading:"Nagłówek strony tytułowej", headingPlaceholder:"Zawarte dokumenty", headingHint:"Pozostaw puste, aby użyć „Zawarte dokumenty”.", outputFilename:"Nazwa pliku wynikowego", merge:"Połącz pliki PDF", initialStatus:"Dodaj co najmniej dwa pliki PDF, aby rozpocząć.", offlineNote:"Działa offline po pierwszym załadowaniu. Bez konta, reklam i chmury.", appLanguage:"Język aplikacji", drag:"Przeciągnij, aby zmienić kolejność", moveUp:"Przenieś w górę", moveDown:"Przenieś w dół", remove:"Usuń", ready:"Gotowe. Zostanie użyta powyższa kolejność.", merging:"Łączenie lokalnie…", creatingContents:"Tworzenie spisu treści…", processing:"Przetwarzanie {i} z {n}: {name}", done:"Gotowe — połączono {n} plików PDF{extra}. Pobieranie powinno rozpocząć się teraz.", extraContents:"strona ze spisem treści", extraBlank:"puste strony oddzielające", engineError:"Silnik PDF jest niedostępny. Połącz się z internetem, odśwież stronę i spróbuj ponownie.", fontError:"Nie udało się załadować biblioteki czcionek. Połącz się ponownie i odśwież aplikację.", regularFontError:"Nie udało się załadować zwykłej czcionki.", boldFontError:"Nie udało się załadować pogrubionej czcionki.", encrypted:"Jeden z plików PDF jest prawdopodobnie zabezpieczony hasłem. Najpierw usuń zabezpieczenie.", mergeError:"Nie udało się połączyć plików PDF. Jeden z nich może być uszkodzony lub używać nieobsługiwanego szyfrowania."},
  sv: {
    subtitle:"Privat. Enkelt. På din enhet.", privacyTitle:"Dina filer stannar på den här enheten", privacyText:"PDF-filerna sammanfogas i din webbläsare. Inget laddas upp.", documents:"Dina dokument", file:"fil", files:"filer", addFiles:"Lägg till PDF-filer", selectMultiple:"Välj flera dokument samtidigt", reorderHint:"Dra handtaget för att ändra ordning. Du kan också använda pilarna.", clear:"Rensa urvalet", empty:"Inga PDF-filer har valts ännu.", options:"Alternativ", blankTitle:"Infoga en tom sida efter varje dokument", blankText:"Praktiskt för att hålla dokument åtskilda vid dubbelsidig utskrift.", contentsTitle:"Lägg till en innehållssida i början", contentsText:"Skapar en försättssida med PDF-filernas namn i den slutliga ordningen.", frontHeading:"Rubrik på försättssidan", headingPlaceholder:"Dokument som ingår", headingHint:"Lämna tomt för att använda ”Dokument som ingår”.", outputFilename:"Filnamn för resultatet", merge:"Slå ihop PDF-filer", initialStatus:"Lägg till minst två PDF-filer för att börja.", offlineNote:"Fungerar offline efter den första inläsningen. Inget konto, inga annonser eller molnlagring.", appLanguage:"Appens språk", drag:"Dra för att ändra ordning", moveUp:"Flytta upp", moveDown:"Flytta ned", remove:"Ta bort", ready:"Redo. Ordningen ovan kommer att användas.", merging:"Slår ihop lokalt…", creatingContents:"Skapar innehållssidan…", processing:"Bearbetar {i} av {n}: {name}", done:"Klart — {n} PDF-filer har slagits ihop{extra}. Nedladdningen bör starta nu.", extraContents:"innehållssida", extraBlank:"tomma avdelningssidor", engineError:"PDF-motorn är inte tillgänglig. Anslut till internet, ladda om och försök igen.", fontError:"Det gick inte att läsa in teckensnittsbiblioteket. Anslut igen och ladda om appen.", regularFontError:"Det gick inte att läsa in det vanliga teckensnittet.", boldFontError:"Det gick inte att läsa in det feta teckensnittet.", encrypted:"En av PDF-filerna verkar vara lösenordsskyddad. Ta bort skyddet först.", mergeError:"Det gick inte att slå ihop PDF-filerna. En fil kan vara skadad eller använda kryptering som inte stöds."},
  no: {
    subtitle:"Privat. Enkelt. På enheten din.", privacyTitle:"Filene dine blir på denne enheten", privacyText:"PDF-filene slås sammen i nettleseren. Ingenting lastes opp.", documents:"Dokumentene dine", file:"fil", files:"filer", addFiles:"Legg til PDF-filer", selectMultiple:"Velg flere dokumenter samtidig", reorderHint:"Dra i håndtaket for å endre rekkefølgen. Du kan også bruke pilene.", clear:"Tøm utvalget", empty:"Ingen PDF-filer er valgt ennå.", options:"Alternativer", blankTitle:"Sett inn en blank side etter hvert dokument", blankText:"Nyttig for å holde dokumenter adskilt ved tosidig utskrift.", contentsTitle:"Legg til en innholdsfortegnelse først", contentsText:"Lager en førsteside med PDF-filnavnene i den endelige rekkefølgen.", frontHeading:"Overskrift på førstesiden", headingPlaceholder:"Inkluderte dokumenter", headingHint:"La feltet stå tomt for å bruke «Inkluderte dokumenter».", outputFilename:"Navn på utfilen", merge:"Slå sammen PDF-filer", initialStatus:"Legg til minst to PDF-filer for å begynne.", offlineNote:"Fungerer uten nett etter første innlasting. Ingen konto, annonser eller skylagring.", appLanguage:"Appspråk", drag:"Dra for å endre rekkefølge", moveUp:"Flytt opp", moveDown:"Flytt ned", remove:"Fjern", ready:"Klar. Rekkefølgen ovenfor blir brukt.", merging:"Slår sammen lokalt…", creatingContents:"Lager innholdsfortegnelse…", processing:"Behandler {i} av {n}: {name}", done:"Ferdig — {n} PDF-filer er slått sammen{extra}. Nedlastingen skal starte nå.", extraContents:"innholdsfortegnelse", extraBlank:"blanke skilleark", engineError:"PDF-motoren er ikke tilgjengelig. Koble til internett, last inn siden på nytt og prøv igjen.", fontError:"Skriftbiblioteket kunne ikke lastes. Koble til igjen og last appen på nytt.", regularFontError:"Kunne ikke laste den vanlige skrifttypen.", boldFontError:"Kunne ikke laste den fete skrifttypen.", encrypted:"En av PDF-filene ser ut til å være passordbeskyttet. Fjern beskyttelsen først.", mergeError:"Kunne ikke slå sammen PDF-filene. En fil kan være skadet eller bruke kryptering som ikke støttes."},
  da: {
    subtitle:"Privat. Enkelt. På din enhed.", privacyTitle:"Dine filer bliver på denne enhed", privacyText:"PDF-filerne samles i din browser. Intet uploades.", documents:"Dine dokumenter", file:"fil", files:"filer", addFiles:"Tilføj PDF-filer", selectMultiple:"Vælg flere dokumenter på én gang", reorderHint:"Træk i håndtaget for at ændre rækkefølgen. Du kan også bruge pilene.", clear:"Ryd valget", empty:"Ingen PDF-filer valgt endnu.", options:"Indstillinger", blankTitle:"Indsæt en tom side efter hvert dokument", blankText:"Nyttigt til at holde dokumenter adskilt ved dobbeltsidet udskrivning.", contentsTitle:"Tilføj en indholdsfortegnelse først", contentsText:"Opretter en forside med PDF-filnavnene i den endelige rækkefølge.", frontHeading:"Overskrift på forsiden", headingPlaceholder:"Inkluderede dokumenter", headingHint:"Lad feltet være tomt for at bruge “Inkluderede dokumenter”.", outputFilename:"Navn på outputfil", merge:"Sammenføj PDF-filer", initialStatus:"Tilføj mindst to PDF-filer for at begynde.", offlineNote:"Fungerer offline efter første indlæsning. Ingen konto, reklamer eller cloudlager.", appLanguage:"Appens sprog", drag:"Træk for at ændre rækkefølge", moveUp:"Flyt op", moveDown:"Flyt ned", remove:"Fjern", ready:"Klar. Rækkefølgen ovenfor bruges.", merging:"Sammenføjer lokalt…", creatingContents:"Opretter indholdsfortegnelse…", processing:"Behandler {i} af {n}: {name}", done:"Færdig — {n} PDF-filer er sammenføjet{extra}. Downloaden starter snart.", extraContents:"indholdsfortegnelse", extraBlank:"tomme skillesider", engineError:"PDF-motoren er ikke tilgængelig. Opret forbindelse til internettet, genindlæs, og prøv igen.", fontError:"Skrifttypebiblioteket kunne ikke indlæses. Opret forbindelse igen, og genindlæs appen.", regularFontError:"Den almindelige skrifttype kunne ikke indlæses.", boldFontError:"Den fede skrifttype kunne ikke indlæses.", encrypted:"En af PDF-filerne ser ud til at være adgangskodebeskyttet. Fjern beskyttelsen først.", mergeError:"PDF-filerne kunne ikke sammenføjes. En fil kan være beskadiget eller bruge kryptering, der ikke understøttes."},
  pt: {
    subtitle:"Privado. Simples. No seu dispositivo.", privacyTitle:"Os seus ficheiros ficam neste dispositivo", privacyText:"Os PDFs são unidos no seu navegador. Nada é enviado.", documents:"Os seus documentos", file:"ficheiro", files:"ficheiros", addFiles:"Adicionar ficheiros PDF", selectMultiple:"Selecione vários documentos de uma só vez", reorderHint:"Arraste a pega para alterar a ordem. Também pode usar as setas.", clear:"Limpar seleção", empty:"Ainda não selecionou nenhum PDF.", options:"Opções", blankTitle:"Inserir uma página em branco após cada documento", blankText:"Útil para separar documentos ao imprimir frente e verso.", contentsTitle:"Adicionar uma página de índice no início", contentsText:"Cria uma página inicial com os nomes dos ficheiros PDF pela ordem final.", frontHeading:"Título da primeira página", headingPlaceholder:"Documentos incluídos", headingHint:"Deixe em branco para usar «Documentos incluídos».", outputFilename:"Nome do ficheiro de saída", merge:"Unir PDFs", initialStatus:"Adicione pelo menos dois ficheiros PDF para começar.", offlineNote:"Funciona offline após o primeiro carregamento. Sem conta, anúncios ou armazenamento na nuvem.", appLanguage:"Idioma da aplicação", drag:"Arrastar para reordenar", moveUp:"Mover para cima", moveDown:"Mover para baixo", remove:"Remover", ready:"Pronto. Será utilizada a ordem acima.", merging:"A unir localmente…", creatingContents:"A criar o índice…", processing:"A processar {i} de {n}: {name}", done:"Concluído — {n} PDFs unidos{extra}. A transferência deverá começar agora.", extraContents:"página de índice", extraBlank:"páginas separadoras em branco", engineError:"O motor de PDF não está disponível. Ligue-se à Internet, recarregue e tente novamente.", fontError:"Não foi possível carregar a biblioteca de tipos de letra. Volte a ligar-se e recarregue a aplicação.", regularFontError:"Não foi possível carregar o tipo de letra normal.", boldFontError:"Não foi possível carregar o tipo de letra a negrito.", encrypted:"Um dos PDFs parece estar protegido por palavra-passe. Remova primeiro a proteção.", mergeError:"Não foi possível unir os PDFs. Um ficheiro pode estar danificado ou usar encriptação não suportada."},
  ga: {
    subtitle:"Príobháideach. Simplí. Ar do ghléas féin.", privacyTitle:"Fanann do chuid comhad ar an ngléas seo", privacyText:"Cuirtear na PDFanna le chéile i do bhrabhsálaí. Ní uaslódáiltear tada.", documents:"Do chuid doiciméad", file:"comhad", files:"comhad", addFiles:"Cuir comhaid PDF leis", selectMultiple:"Roghnaigh roinnt doiciméad ag an am céanna", reorderHint:"Tarraing an hanla chun an t-ord a athrú. Is féidir na saigheada a úsáid freisin.", clear:"Glan an roghnúchán", empty:"Níl aon PDF roghnaithe fós.", options:"Roghanna", blankTitle:"Cuir leathanach bán i ndiaidh gach cáipéise", blankText:"Úsáideach chun cáipéisí a dheighilt agus priontáil ar an dá thaobh á déanamh.", contentsTitle:"Cuir leathanach inneachair ag an tús", contentsText:"Cruthaíonn sé leathanach tosaigh ina liostaítear ainmneacha na gcomhad PDF san ord deiridh.", frontHeading:"Ceannteideal an leathanaigh tosaigh", headingPlaceholder:"Cáipéisí san áireamh", headingHint:"Fág bán é chun “Cáipéisí san áireamh” a úsáid.", outputFilename:"Ainm an chomhaid aschuir", merge:"Cuir PDFanna le chéile", initialStatus:"Cuir dhá chomhad PDF ar a laghad leis chun tosú.", offlineNote:"Oibríonn sé as líne tar éis an chéad luchtaithe. Gan chuntas, fógraí ná stóráil néil.", appLanguage:"Teanga na haipe", drag:"Tarraing chun an t-ord a athrú", moveUp:"Bog suas", moveDown:"Bog síos", remove:"Bain", ready:"Réidh. Úsáidfear an t-ord thuas.", merging:"Á gcomhcheangal go háitiúil…", creatingContents:"Leathanach inneachair á chruthú…", processing:"{i} as {n} á phróiseáil: {name}", done:"Críochnaithe — cuireadh {n} PDF le chéile{extra}. Ba cheart go dtosódh an íoslódáil anois.", extraContents:"leathanach inneachair", extraBlank:"leathanaigh dheighilte bhána", engineError:"Níl inneall PDF ar fáil. Ceangail leis an idirlíon, athlódáil, agus bain triail eile as.", fontError:"Níorbh fhéidir leabharlann na gclónna a luchtú. Ceangail arís agus athlódáil an aip.", regularFontError:"Níorbh fhéidir an gnáthchló a luchtú.", boldFontError:"Níorbh fhéidir an cló trom a luchtú.", encrypted:"Is cosúil go bhfuil ceann de na PDFanna cosanta le pasfhocal. Bain an chosaint ar dtús.", mergeError:"Níorbh fhéidir na PDFanna a chur le chéile. D’fhéadfadh comhad a bheith damáistithe nó criptiú nach dtacaítear leis a úsáid."}
};

const CONTENTS_LABELS = { en:"Contents", de:"Inhaltsverzeichnis", fr:"Sommaire", es:"Índice", it:"Indice", nl:"Inhoud", pl:"Spis treści", sv:"Innehåll", no:"Innhold", da:"Indhold", pt:"Índice", ga:"Clár ábhair" };
let language = "en";
try { appLanguage.value = localStorage.getItem("pdf-merger-language") || "en"; } catch (_) {}
let files = [];
let draggedFile = null;
let activePointerId = null;

function t(key, vars = {}) {
  let value = (LANG[language] && LANG[language][key]) || LANG.en[key] || key;
  return value.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? `{${name}}`);
}
function applyLanguage() {
  language = LANG[appLanguage.value] ? appLanguage.value : "en";
  try { localStorage.setItem("pdf-merger-language", language); } catch (_) {}
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (LANG[language][key]) element.textContent = t(key);
  });
  contentsHeadingInput.placeholder = t("headingPlaceholder");
  appLanguage.setAttribute("aria-label", t("appLanguage"));
  render();
}
appLanguage.addEventListener("change", applyLanguage);
contentsOption.addEventListener("change", () => { contentsHeadingField.hidden = !contentsOption.checked; });

const formatSize = bytes => bytes < 1024 * 1024
  ? `${Math.max(1, Math.round(bytes / 1024))} KB`
  : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

function moveFileBefore(dragged, target, placeAfter = false) {
  if (!dragged || !target || dragged === target) return;
  const from = files.indexOf(dragged);
  let to = files.indexOf(target);
  if (from < 0 || to < 0) return;
  files.splice(from, 1);
  if (from < to) to--;
  if (placeAfter) to++;
  files.splice(to, 0, dragged);
  const rows = Array.from(list.querySelectorAll(".file-row"));
  const draggedRow = rows.find(row => row._file === dragged);
  const targetRow = rows.find(row => row._file === target);
  if (draggedRow && targetRow) {
    list.insertBefore(draggedRow, placeAfter ? targetRow.nextSibling : targetRow);
    Array.from(list.querySelectorAll(".file-row")).forEach((row, index) => { row.dataset.index = String(index); });
  }
}

function render() {
  count.textContent = `${files.length} ${files.length === 1 ? t("file") : t("files")}`;
  mergeButton.disabled = files.length < 2;
  clearButton.disabled = files.length === 0;
  if (!files.length) {
    list.innerHTML = "";
    const empty = document.createElement("li"); empty.className = "empty"; empty.textContent = t("empty"); list.append(empty);
    status.textContent = t("initialStatus");
    return;
  }
  list.innerHTML = "";
  files.forEach((file, index) => {
    const li = document.createElement("li"); li.className = "file-row"; li.dataset.index = String(index); li._file = file;
    const handle = document.createElement("button"); handle.type = "button"; handle.className = "drag-handle"; handle.textContent = "⠿"; handle.title = t("drag"); handle.setAttribute("aria-label", `${t("drag")}: ${file.name}`);
    handle.addEventListener("pointerdown", event => { if (event.button !== 0) return; event.preventDefault(); draggedFile = file; activePointerId = event.pointerId; li.classList.add("is-dragging"); });
    const icon = document.createElement("div"); icon.className = "pdf-icon"; icon.textContent = "PDF";
    const info = document.createElement("div"); info.className = "file-info";
    const name = document.createElement("div"); name.className = "file-name"; name.textContent = file.name;
    const size = document.createElement("div"); size.className = "file-size"; size.textContent = formatSize(file.size); info.append(name, size);
    const actions = document.createElement("div"); actions.className = "actions";
    const up = document.createElement("button"); up.type = "button"; up.textContent = "↑"; up.title = t("moveUp"); up.setAttribute("aria-label", `${t("moveUp")}: ${file.name}`); up.disabled = index === 0;
    up.addEventListener("click", () => { [files[index - 1], files[index]] = [files[index], files[index - 1]]; render(); });
    const down = document.createElement("button"); down.type = "button"; down.textContent = "↓"; down.title = t("moveDown"); down.setAttribute("aria-label", `${t("moveDown")}: ${file.name}`); down.disabled = index === files.length - 1;
    down.addEventListener("click", () => { [files[index + 1], files[index]] = [files[index], files[index + 1]]; render(); });
    const remove = document.createElement("button"); remove.type = "button"; remove.textContent = "×"; remove.title = t("remove"); remove.className = "remove"; remove.setAttribute("aria-label", `${t("remove")}: ${file.name}`);
    remove.addEventListener("click", () => { files.splice(index, 1); render(); });
    actions.append(up, down, remove); li.append(handle, icon, info, actions); list.append(li);
  });
  status.textContent = t("ready");
}

document.addEventListener("pointermove", event => {
  if (!draggedFile || event.pointerId !== activePointerId) return;
  const underPointer = document.elementFromPoint(event.clientX, event.clientY);
  const targetRow = underPointer && underPointer.closest(".file-row");
  if (!targetRow) return;
  const targetFile = files[Number(targetRow.dataset.index)];
  const rect = targetRow.getBoundingClientRect();
  moveFileBefore(draggedFile, targetFile, event.clientY > rect.top + rect.height / 2);
});
function finishDrag(event) {
  if (!draggedFile || (event && event.pointerId !== activePointerId)) return;
  draggedFile = null; activePointerId = null;
  document.querySelectorAll(".file-row.is-dragging").forEach(row => row.classList.remove("is-dragging"));
  render();
}
document.addEventListener("pointerup", finishDrag);
document.addEventListener("pointercancel", finishDrag);

input.addEventListener("change", () => {
  const incoming = Array.from(input.files || []);
  for (const file of incoming) {
    if (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") continue;
    if (!files.some(existing => existing.name === file.name && existing.size === file.size && existing.lastModified === file.lastModified)) files.push(file);
  }
  input.value = ""; render();
});
clearButton.addEventListener("click", () => { files = []; render(); });

function wrapText(text, font, fontSize, maxWidth) {
  const words = String(text).replace(/\u00a0/g, " ").split(/\s+/); const lines = []; let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) line = candidate;
    else {
      if (line) lines.push(line);
      if (font.widthOfTextAtSize(word, fontSize) <= maxWidth) line = word;
      else { let part = ""; for (const char of word) { if (font.widthOfTextAtSize(part + char, fontSize) > maxWidth && part) { lines.push(part); part = char; } else part += char; } line = part; }
    }
  }
  if (line) lines.push(line); return lines;
}
function addContentsPages(document, documentFiles, fonts, headingText, contentsLabel) {
  const { regular, bold } = fonts; const pageWidth = 595.28; const pageHeight = 841.89; const margin = 58; const contentWidth = pageWidth - margin * 2; const fontSize = 11; const lineHeight = 17; let page; let y;
  const newPage = continuation => {
    page = document.addPage([pageWidth, pageHeight]);
    const heading = continuation ? `${headingText} (continued)` : headingText;
    const headingLines = wrapText(heading, bold, 21, contentWidth); const headingTop = pageHeight - 68;
    headingLines.forEach((line, index) => page.drawText(line, { x: margin, y: headingTop - index * 26, size: 21, font: bold, color: PDFLib.rgb(0.10, 0.16, 0.25) }));
    const subtitleY = headingTop - headingLines.length * 26 - 1;
    page.drawText(contentsLabel, { x: margin, y: subtitleY, size: 10, font: regular, color: PDFLib.rgb(0.42, 0.47, 0.55) });
    const ruleY = subtitleY - 16;
    page.drawLine({ start: { x: margin, y: ruleY }, end: { x: pageWidth - margin, y: ruleY }, thickness: 1, color: PDFLib.rgb(0.84, 0.87, 0.91) });
    y = ruleY - 34;
  };
  newPage(false);
  documentFiles.forEach((file, index) => {
    const displayName = file.name.replace(/\.pdf$/i, ""); const lines = wrapText(displayName, regular, fontSize, contentWidth - 36); const required = Math.max(lineHeight, lines.length * lineHeight) + 10;
    if (y - required < 58) newPage(true);
    page.drawText(`${index + 1}.`, { x: margin, y, size: fontSize, font: bold, color: PDFLib.rgb(0.22, 0.31, 0.45) });
    lines.forEach((line, lineIndex) => page.drawText(line, { x: margin + 30, y: y - lineIndex * lineHeight, size: fontSize, font: regular, color: PDFLib.rgb(0.16, 0.19, 0.24) }));
    y -= required;
  });
}
async function loadContentsFonts(document) {
  if (!window.fontkit) throw new Error(t("fontError"));
  document.registerFontkit(window.fontkit);
  const [regularBytes, boldBytes] = await Promise.all([
    fetch("./NotoSans-Regular.ttf").then(response => { if (!response.ok) throw new Error(t("regularFontError")); return response.arrayBuffer(); }),
    fetch("./NotoSans-Bold.ttf").then(response => { if (!response.ok) throw new Error(t("boldFontError")); return response.arrayBuffer(); })
  ]);
  const regular = await document.embedFont(regularBytes, { subset: true }); const bold = await document.embedFont(boldBytes, { subset: true }); return { regular, bold };
}

mergeButton.addEventListener("click", async () => {
  if (files.length < 2) return;
  if (!window.PDFLib) { status.textContent = t("engineError"); return; }
  mergeButton.disabled = true; clearButton.disabled = true; status.textContent = t("merging");
  try {
    const merged = await PDFLib.PDFDocument.create(); const orderedFiles = [...files];
    if (contentsOption.checked) {
      status.textContent = t("creatingContents"); const fonts = await loadContentsFonts(merged);
      const customHeading = contentsHeadingInput.value.trim() || t("headingPlaceholder");
      addContentsPages(merged, orderedFiles, fonts, customHeading, CONTENTS_LABELS[language] || CONTENTS_LABELS.en);
    }
    for (let i = 0; i < orderedFiles.length; i++) {
      const file = orderedFiles[i]; status.textContent = t("processing", { i: i + 1, n: orderedFiles.length, name: file.name });
      const bytes = await file.arrayBuffer(); const source = await PDFLib.PDFDocument.load(bytes, { ignoreEncryption: false }); const sourcePages = source.getPages();
      const pages = await merged.copyPages(source, source.getPageIndices()); pages.forEach(page => merged.addPage(page));
      if (blankPagesOption.checked) { const lastPage = sourcePages[sourcePages.length - 1]; const { width, height } = lastPage.getSize(); merged.addPage([width, height]); }
    }
    const output = await merged.save(); const blob = new Blob([output], { type: "application/pdf" }); const url = URL.createObjectURL(blob); const a = document.createElement("a");
    const safeName = (outputName.value.trim() || "merged-document").replace(/[\\/:*?"<>|]+/g, "-"); a.href = url; a.download = `${safeName}.pdf`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 30000);
    status.textContent = t("done", { n: orderedFiles.length, extra: "" });
  } catch (error) {
    console.error(error);
    status.textContent = error && /encrypt/i.test(error.message) ? t("encrypted")
      : (error && error.message && /font|library|load/i.test(error.message) ? error.message : t("mergeError"));
  } finally { mergeButton.disabled = files.length < 2; clearButton.disabled = files.length === 0; }
});

if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
applyLanguage();
