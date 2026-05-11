import { useState, useCallback, useRef, useEffect } from "react";

const CATEGORIES = {
  jacht: "Jachtbedienung & Jachtführung",
  technik: "Jachtbau, Schiffstechnik & Motoren",
  navigation: "Navigation",
  recht: "Rechtskunde",
  wetter: "Wetterkunde",
  sicherheit: "Sicherheit auf See",
  segel: "Segel- & Bootskunde",
};

const CAT_ICONS = {
  jacht: "⚓", technik: "🔧", navigation: "🧭", recht: "⚖️",
  wetter: "🌤️", sicherheit: "🆘", segel: "⛵",
};

const QUESTIONS = [
  {
    id: 1, cat: `jacht`,
    q: `Wie belegen Sie eine Klampe korrekt?`,
    opts: [`Mit einem Schotstek`, `Mit Kreuzschlägen und Kopfschlag`, `Mit einem Palstek`, `Mit einem Achterknoten`],
    correct: 1,
    exp: `Eine Klampe wird mit Kreuzschlägen und abschließendem Kopfschlag belegt - die klassische seemännische Methode.`,
    ref: `Seemannschaft - Klampe belegen`
  },
  {
    id: 2, cat: `jacht`,
    q: `Welcher Moment ist bei Anker auf am kritischsten?`,
    opts: [`Der Moment, in dem die Jacht Fahrt aufnimmt`, `Der Moment, in dem der Anker aus dem Grund bricht, aber noch im Wasser ist`, `Der Moment, in dem die Ankerwinsch Zug auf den Anker gibt`, `Der Moment, an dem der Anker an Deck gelangt`],
    correct: 1,
    exp: `Kritisch ist der Moment, wenn der Anker aus dem Grund bricht - er pendelt schwer und kann Bug beschädigen.`,
    ref: `Ankermanöver`
  },
  {
    id: 3, cat: `jacht`,
    q: `Welchen Knoten verwenden Sie, um zwei verschieden starke Leinen zu verbinden?`,
    opts: [`Einen Kreuzknoten`, `Einen Schotstek`, `Einen Webeleinstek`, `2 halbe Schläge`],
    correct: 1,
    exp: `Der Schotstek ist speziell für das Verbinden ungleich starker Leinen gemacht.`,
    ref: `Seemannschaft - Knoten`
  },
  {
    id: 4, cat: `jacht`,
    q: `Was ist eine Gastlandflagge?`,
    opts: [`Die Nationalflagge des Landes, in dem die Jacht hergestellt wurde`, `Die Nationalflagge des Landes, aus dem die Crew stammt`, `Die Nationalflagge des Landes, aus dem die Jacht kommt`, `Die Nationalflagge des Landes, in dessen Hoheitsgewässern sich die Jacht befindet`],
    correct: 3,
    exp: `Gastlandflagge = Nationalflagge des Gastlands, geführt an Steuerbord unter den Salingen.`,
    ref: `Segel- und Bootskunde C5: Flaggen`
  },
  {
    id: 5, cat: `jacht`,
    q: `Was kontrollieren Sie vor dem Starten der Maschine?`,
    opts: [`Ob Kühlwasser aus dem Auspuff spritzt`, `Ob alle Crewmitglieder an den Ihnen zugewiesenen Plätzen sind`, `Ob alle Festmacherleinen korrekt belegt sind`, `Ob sich Leinen im Wasser in der Nähe des Propellers befinden`],
    correct: 3,
    exp: `Leine im Propeller kann Antrieb blockieren - unbedingt vor Start prüfen.`,
    ref: `Jachtbedienung`
  },
  {
    id: 6, cat: `jacht`,
    q: `Welche Drehzahl wählen Sie bei längeren Fahrten unter Maschine?`,
    opts: [`Die Drehzahl, bei der die Maschine das höchste Drehmoment hat`, `Die Drehzahl, bei der das Verhältnis Reichweite/Verbrauch am Besten ist`, `Die Drehzahl, die den geringsten Stundenverbrauch ermöglicht`, `Die Drehzahl, die die höchste Fahrtgeschwindigkeit ermöglicht`],
    correct: 1,
    exp: `Wirtschaftlichste Drehzahl = bestes Verhältnis Reichweite/Verbrauch.`,
    ref: `Jachtbedienung`
  },
  {
    id: 7, cat: `jacht`,
    q: `Was tun Sie mit Leinen, die Sie nicht benötigen?`,
    opts: [`Nicht mehr benötigte Leinen müssen an geeigneter Stelle im Hafen entsorgt werden`, `Am besten sollten Leinen so liegen gelassen werden, wie sie fallen, da sich dann keine Knoten bilden können`, `Nicht benötigte Leinen werden lose in die Backskiste gelegt`, `Nicht benötigte Leinen sollten zu einem Bunsch aufgeschossen in der Backskiste verstaut werden`],
    correct: 3,
    exp: `Leinen werden zu einem Bunsch aufgeschossen in der Backskiste verstaut.`,
    ref: `Seemannschaft`
  },
  {
    id: 8, cat: `jacht`,
    q: `Woran befestigen Sie bevorzugt ihre Vorleine an einer Boje?`,
    opts: [`An der Boje befindet sich eine sichere Leine, die an Bord belegt wird`, `An der Leine oder Kette, mit der die Boje am Grund verankert ist`, `An der Boje selbst`, `An dem Fangring auf der Boje`],
    correct: 1,
    exp: `Vorleine an der Grundkette/Grundleine der Boje - diese ist stärker belastbar als die Boje.`,
    ref: `Ankermanöver`
  },
  {
    id: 9, cat: `jacht`,
    q: `Was tun Sie, nachdem Sie den Anker eingefahren haben?`,
    opts: [`Nichts, nach dem Einfahren des Ankers ist das Ankermanöver abgeschlossen`, `Entlasten der Ankerwinsch, zB durch Einbinden einer Leine, die auf der Bugklampe belegt wird`, `Dichtholen der Ankerkette, damit der Schwojradius verringert wird`, `Einbinden eines Reitgewichts, damit die Kette in der Ankerwinsch höher belastet wird`],
    correct: 1,
    exp: `Ankerwinsch durch Einbinden einer Leine auf der Bugklampe entlasten.`,
    ref: `Ankermanöver`
  },
  {
    id: 10, cat: `jacht`,
    q: `Was ist bei Manövern mit 2 Maschinen zu beachten?`,
    opts: [`Dass unterschiedliche Drehzahlen bei geringen Geschwindigkeiten zu einer Drehung der Jacht führen`, `Dass das Ruderblatt von den Maschinen nicht angeströmt wird`, `Manöver mit 2 Maschinen unterscheiden sich nicht wesentlich von Manövern mit nur einer Maschine`, `Dass die Jacht schneller auf Ruderlagen reagiert`],
    correct: 0,
    exp: `Bei 2 Maschinen: unterschiedliche Drehzahlen führen zu Drehung - Drehen auf der Stelle möglich.`,
    ref: `Jachtbedienung`
  },
  {
    id: 11, cat: `jacht`,
    q: `Wann ist der Radeffekt besonders groß?`,
    opts: [`Bei Wellenantrieb in Vorausfahrt`, `Bei einem Jetantrieb`, `Bei geringer Drehzahl`, `Bei Wellenantrieb in Retourfahrt`],
    correct: 3,
    exp: `Radeffekt ist bei Wellenantrieb in Rückwärtsfahrt am größten.`,
    ref: `Jachtbedienung`
  },
  {
    id: 12, cat: `jacht`,
    q: `Welche Pflichten hat ein Crewmitglied?`,
    opts: [`Es hat sämtliche Behördenwege für den Schiffsführer zu erledigen`, `Es hat sich nach besten Wissen an der Schiffsführung zu beteiligen`, `Es hat die Anweisungen des Schiffsführers die Schiffsführung betreffend zu befolgen`, `Ein Crewmitglied hat keine besonderen Pflichten`],
    correct: 2,
    exp: `Crewmitglieder müssen den Anweisungen des Schiffsführers in Schiffsführungsfragen folgen.`,
    ref: `Rechtskunde`
  },
  {
    id: 13, cat: `jacht`,
    q: `Wie legen Sie unter Einfluss von Wind und Strom an?`,
    opts: [`Wind und Strom sind nur bei Segeljachten zu beachten`, `So weit wie möglich gegen Wind- und Stromrichtung`, `So weit wie möglich mit Wind- und Stromrichtung`, `Wind und Strom können beim Anlegen vernachlässigt werden`],
    correct: 1,
    exp: `Immer gegen Wind und Strom anlegen - beste Kontrolle, natürliche Abbremsung.`,
    ref: `Jachtbedienung`
  },
  {
    id: 14, cat: `jacht`,
    q: `Welche Vorbereitung treffen Sie unter anderem, wenn Sie längsseits anlegen wollen?`,
    opts: [`Vorbereiten von Bootshaken und Beiboot`, `Feststellen der genauen Position`, `Einholen des aktuellen Wetterberichts`, `Einweisung der Crew, Vorbereitung von Festmachern und Fendern`],
    correct: 3,
    exp: `Vorbereitung: Einweisung Crew, Festmacher, Fender auf richtiger Seite.`,
    ref: `Jachtbedienung`
  },
  {
    id: 15, cat: `jacht`,
    q: `Was ist der Reck einer Leine?`,
    opts: [`Der Begriff Reck wird bei Leinen nicht verwendet`, `Der Reck einer Leine gibt an, um wie viel Prozent sie sich verkürzt, wenn sie nass wird`, `Der Reck einer Leine gibt an, um wie viel Prozent sich eine Leine bei Belastung dehnt eher sie bricht`, `Reck ist ein seemännischer Ausdruck für die Bruchlast einer Leine`],
    correct: 2,
    exp: `Reck = prozentuale Dehnung einer Leine bei Belastung vor dem Bruch.`,
    ref: `Seemannschaft`
  },
  {
    id: 16, cat: `jacht`,
    q: `Wird der Radeffekt bei schräger Welle größer?`,
    opts: [`Der Radeffekt ist bei schräg stehender Welle größer`, `Der Radeffekt ist bei schräg stehender Welle in etwa gleich groß`, `Der Radeffekt ist bei schräg stehender Welle geringer`, `Der Radeffekt wird durch eine schräg stehende Welle nicht beeinflusst`],
    correct: 2,
    exp: `Bei schräger Welle ist der Radeffekt geringer.`,
    ref: `Jachtbedienung`
  },
  {
    id: 17, cat: `jacht`,
    q: `Ist dieser Palstek korrekt geknüpft?`,
    opts: [`Nein, dieser Knoten zieht sich bei Belastung nahezu unlösbar zusammen`, `Nein, dieser Knoten ist unseemännisch`, `Ja, dieser Knoten ist korrekt geknüpft`, `Nein, dieser Knoten löst sich bei Belastung`],
    correct: 0,
    exp: `Dieser Knoten zieht sich bei Belastung nahezu unlösbar zusammen - kein korrekter Palstek.`,
    ref: `Knoten`
  },
  {
    id: 18, cat: `jacht`,
    q: `In welche Richtung legen Sie beim Drehen am Teller das Ruder?`,
    opts: [`In die Richtung, in die das Schiff nicht drehen soll`, `In die Richtung, in die das Heck durch den Radeffekt in Vorwärtsfahrt versetzt wird`, `In die Richtung, in die das Heck durch den Radeffekt bei Rückwärtsfahrt versetzt wird`, `Die Ruderlage muss mittig sein. Die Drehung erfolgt ausschließlich durch den Radeffekt`],
    correct: 1,
    exp: `Beim Drehen am Teller das Ruder in die Richtung legen, in die das Heck durch den Radeffekt in Vorwärtsfahrt versetzt wird.`,
    ref: `Jachtbedienung`
  },
  {
    id: 19, cat: `jacht`,
    q: `Woher können Sie Informationen über den Ankergrund beziehen?`,
    opts: [`Aus dem Ankerbuchthandbuch`, `Aus dem Leuchtfeuerverzeichnis`, `Aus den Nachrichten für Seefahrer`, `Aus der Seekarte`],
    correct: 3,
    exp: `Informationen über Ankergrund findet man in der Seekarte (z.B. S für Sand, M für Schlamm).`,
    ref: `Navigation`
  },
  {
    id: 20, cat: `jacht`,
    q: `In welche Richtung wird das Heck einer Jacht durch den Radeffekt versetzt?`,
    opts: [`In Drehrichtung der Schraube`, `Gegen die Drehrichtung der Schraube`, `Das ist nicht vorhersehbar`, `Gar nicht`],
    correct: 0,
    exp: `Das Heck wird in Drehrichtung der Schraube versetzt.`,
    ref: `Jachtbedienung`
  },
  {
    id: 21, cat: `jacht`,
    q: `Welcher Anker ist hier abgebildet?`,
    opts: [`Ein Jambo Anker`, `Ein Bruce Anker`, `Ein Pflugschar Anker`, `Ein Danforth Anker`],
    correct: 3,
    exp: `Danforth-Anker - erkennbar an den flachen, dreieckigen Flunken.`,
    ref: `Ankerkunde`
  },
  {
    id: 22, cat: `jacht`,
    q: `Kann der Radeffekt einer Jacht beim Anlegen genutzt werden?`,
    opts: [`Nein, der Radeffekt ist beim An- und Ablegen immer störend`, `Ja, da durch den Radeffekt auf engeren Räumen manövriert werden kann`, `Ja, aber nur in Vorausfahrt`, `Der Radeffekt spielt bei Hafenmanövern keine Rolle`],
    correct: 1,
    exp: `Ja, der Radeffekt ermöglicht Manövrieren auf engem Raum.`,
    ref: `Jachtbedienung`
  },
  {
    id: 23, cat: `jacht`,
    q: `Wie heißt die in der Abbildung gezeigte seemännische Arbeit?`,
    opts: [`Augspleiß`, `Kurzspleiß`, `Rückspleiß`, `Langspleiß`],
    correct: 0,
    exp: `Augspleiß - der geschlossene Auge-Spleiß am Ende einer Leine.`,
    ref: `Seemannschaft`
  },
  {
    id: 24, cat: `jacht`,
    q: `Mit welchem Knoten befestigen Sie Fender an der Reling?`,
    opts: [`Mit einem Roringstek`, `Mit einem Palstek`, `Mit einem Webeleinstek`, `Mit einem Achterknoten`],
    correct: 2,
    exp: `Fender an der Reling mit Webeleinstek befestigen - einfach und sicher.`,
    ref: `Seemannschaft - Knoten`
  },
  {
    id: 25, cat: `jacht`,
    q: `Welche Leine sollte beim längsseits Anlegen zuerst gelegt werden?`,
    opts: [`Die Achterspring`, `Die Vorspring`, `Die Heckleine`, `Die Vorleine`],
    correct: 1,
    exp: `Die Vorspring zuerst - sie verhindert Vortreiben. Dann weitere Leinen.`,
    ref: `Anlegemanöver`
  },
  {
    id: 26, cat: `jacht`,
    q: `Was sollten Sie bedenken, wenn Sie eine Ankerwache mit GPS einrichten?`,
    opts: [`Dass der Schwojradius um die Genauigkeit des GPS vergrößert werden sollte`, `Dass die Ankerposition um den in der Seekarte angegebenen Wert berichtigt werden muss`, `Dass der Alarmton so laut gewählt wird, dass er auch in der Bugkabine wahrnehmbar ist`, `Dass die Schiffsposition um den in der Seekarte angegebenen Wert berichtigt werden muss`],
    correct: 0,
    exp: `Schwojradius um GPS-Genauigkeit vergrößern - sonst Fehlalarm.`,
    ref: `Ankern`
  },
  {
    id: 27, cat: `jacht`,
    q: `Spielt die schräge Welle beim Wellenantrieb eine Rolle?`,
    opts: [`Nein, das spielt keine Rolle`, `Nur bei einem Jetantrieb`, `Nur dann, wenn mehrere Antriebe vorhanden sind`, `Ja, dadurch wird der Radeffekt noch verstärkt`],
    correct: 3,
    exp: `Schräge Welle verstärkt den Radeffekt zusätzlich.`,
    ref: `Jachtbedienung`
  },
  {
    id: 28, cat: `jacht`,
    q: `Ist der Radeffekt bei Vorwärts- oder Rückwärtsfahrt größer?`,
    opts: [`Der Radeffekt ist bei Rückwärtsfahrt größer`, `Der Radeffekt ist bei Rückwärts- und Vorausfahrt gleich groß`, `Der Radeffekt ist bei Vorausfahrt größer`, `Der Radeffekt wird durch die Fahrtrichtung nicht beeinflusst`],
    correct: 0,
    exp: `Radeffekt ist bei Rückwärtsfahrt größer.`,
    ref: `Jachtbedienung`
  },
  {
    id: 29, cat: `jacht`,
    q: `Was ist im Hinblick auf die Leinenführung in Schleusens zu beachten?`,
    opts: [`Während des Scheusens darf man sich nur mit Hilfe des Bootshakens an der Schleusenmauer gehalten werden`, `Dass die Leinen während des Schleusens bedient werden müssen`, `Während des Scheusens darf die Jacht keinesfalls irgendwo festgemacht sein und darf sich nur mit eigener Kraft auf der ihr zugewiesenen Position halten`, `Dass die Leinen während des Schleusens fest belegt und auf keinen Fall umbelegt werden dürfen`],
    correct: 1,
    exp: `Beim Schleusen müssen die Leinen bedient (umbelegt) werden können.`,
    ref: `Schleusenfahrt`
  },
  {
    id: 30, cat: `jacht`,
    q: `Was ist ein Reiseplan?`,
    opts: [`Eine Planung der Route mit ungefährer Fahrzeit und ungefährer Distanz zum Zielort`, `Ein Plan, welche Tätigkeiten die Crew während der Reise zu erledigen hat`, `Ein Plan, welche Arbeiten der Skipper während der Fahrt durchzuführen hat`, `Ein Plan des Kabinenlayouts, damit sich die Crew während der Reise besser zurecht findet`],
    correct: 0,
    exp: `Reiseplan = Routenplanung mit ungefährer Fahrzeit und Distanz.`,
    ref: `Reiseplanung`
  },
  {
    id: 31, cat: `jacht`,
    q: `Kann sich die Bruchlast einer Leine aus Kunstfaser im Laufe der Zeit verändern?`,
    opts: [`Ja, durch unsachgemäße, feuchte Lagerung kann Kunstfasertauwerk verrotten.`, `Ja, durch Sonneneinstrahlung, Salzwasser oder Verschmutzung können die Fasern einer Leine geschädigt werden und dadurch die Leine an Bruchlast verlieren`, `Nein, eine Kunstfaserleine ändert ihre Eigenschaften nicht`, `Ja, durch oftmalige Benutzung wird eine Leine langsam ihre Bruchlast verlieren`],
    correct: 1,
    exp: `Sonneneinstrahlung, Salzwasser, Verschmutzung schädigen Kunstfasern und verringern die Bruchlast.`,
    ref: `Seemannschaft`
  },
  {
    id: 32, cat: `jacht`,
    q: `Was ist beim Liegen im Päckchen zu beachten?`,
    opts: [`Dass nur Leinen verwendet werden, die an Land befestigt werden`, `Dass sowohl die Leinen als auch die Springs am innen liegenden Schiff befestigt werden`, `Dass nur Springs am innen liegenden Schiff befestigt werden`, `Dass die Leinen an Land und die Springs am innen liegenden Schiff befestigt werden`],
    correct: 3,
    exp: `Im Päckchen: Leinen an Land, Springs zum innen liegenden Schiff.`,
    ref: `Anlegemanöver`
  },
  {
    id: 33, cat: `jacht`,
    q: `Ist ein Schiffsführer zur Hilfeleistung auf See verpflichtet?`,
    opts: [`Ja, der Schiffsführer ist zur Hilfeleistung auf See verpflichtet`, `Nein, es gehört allerdings zur guten Seemannschaft.`, `Nein, Hilfeleistung auf See ist nicht verpflichtend`, `Ja, allerdings nur, wenn Notsignale abgegeben wurden`],
    correct: 0,
    exp: `Der Schiffsführer ist gesetzlich zur Hilfeleistung auf See verpflichtet (SOLAS).`,
    ref: `Rechtskunde`
  },
  {
    id: 34, cat: `jacht`,
    q: `Was bedenken Sie bei der Aufgabenverteilung an die Crew?`,
    opts: [`Aufgaben werden nach Kabinenbelegung verteilt`, `Berufliche Ausbildung der einzelnen Crewmitglieder`, `Körperliche und geistige Fähigkeiten der einzelnen Crewmitglieder`, `Nichts, alle Aufgaben werden abwechselnd von allen Crewmitgliedern bewältigt`],
    correct: 2,
    exp: `Aufgabenverteilung nach körperlichen und geistigen Fähigkeiten der Crewmitglieder.`,
    ref: `Crewmanagement`
  },
  {
    id: 35, cat: `jacht`,
    q: `Ist Ankern in Naturschutzgebieten generell verboten?`,
    opts: [`In Naturschutzgebieten ist es weltweit verboten zu ankern`, `Naturschutzgebiete dürfen weltweit nicht befahren werden`, `In Naturschutzgebieten darf nur mit speziellen Schonankern geankert werden`, `In Naturschutzgebieten kann ankern sowohl erlaubt als auch verboten sein. Darüber muss sich der Schiffsführer vor Antritt der Fahrt informieren`],
    correct: 3,
    exp: `In Naturschutzgebieten kann Ankern erlaubt oder verboten sein - vorab informieren!`,
    ref: `Rechtskunde`
  },
  {
    id: 36, cat: `jacht`,
    q: `Wie sollte die Ankerkette im Ankerkasten befestigt sein?`,
    opts: [`Mit einem ausreichend dimensionierten Tampen`, `Die Kette sollte nicht mit dem Schiff verbunden sein, damit sie im Notfall schnell ausrauschen kann`, `Mit einem Schäkel`, `An einem dafür vorgesehenen Beschlag angeschweißt`],
    correct: 0,
    exp: `Mit einem ausreichend dimensionierten Tampen - im Notfall schnell kappbar.`,
    ref: `Ankermanöver`
  },
  {
    id: 37, cat: `jacht`,
    q: `In welche Richtung wird das Heck durch den Radeffekt versetzt?`,
    opts: [`Durch den Radeffekt wird der Bug, nicht das Heck, versetzt`, `In welche Richtung das Heck versetzt wird ist nicht vorhersehbar`, `Das Heck wird immer gegen die Drehrichtung des Propellers versetzt`, `Das Heck wird immer in Drehrichtung des Propellers versetzt`],
    correct: 3,
    exp: `Das Heck wird immer in Drehrichtung des Propellers versetzt.`,
    ref: `Jachtbedienung`
  },
  {
    id: 38, cat: `jacht`,
    q: `Sollten Sie eine elektrische Ankerwinsch ohne laufender Maschine verwenden?`,
    opts: [`Nein, da die Ankerwinsch direkt von der Lichtmaschine betrieben wird`, `Nein, da der hohe Stromverbrauch die Batterien stark belastet`, `Ja, da sonst die Maschine zu stark beansprucht wird`, `Ja, weil der Einfluss der Lichtmaschine die Ankerwinsch überlasten kann`],
    correct: 1,
    exp: `Nein - hoher Stromverbrauch der Ankerwinsch belastet die Batterien stark.`,
    ref: `Elektrik`
  },
  {
    id: 39, cat: `jacht`,
    q: `Wie kann ein Tampen gegen das Aufdrüseln gesichert werden?`,
    opts: [`Durch das Anbringen eines Steks`, `Durch das Anbringen eines Rundtörns`, `Durch das Anbringen eines Taklings`, `Durch das Anbringen eines halben Schlages`],
    correct: 2,
    exp: `Takling (Bändsel) verhindert das Aufdrüseln eines Tampenendes.`,
    ref: `Seemannschaft`
  },
  {
    id: 40, cat: `jacht`,
    q: `Was ist bei einem Knoten in Hinblick auf die Bruchlast der Leine zu beachten?`,
    opts: [`Je nach Beschaffenheit des Knotens kann die Bruchlast einer Leine bis auf die Hälfte des Ursprungswertes verringert werden`, `Knoten haben keine Auswirkung auf die Bruchlast einer Leine`, `Je nach Beschaffenheit des Knotens kann die Bruchlast einer Leine um bis zu 80 Prozent des Ursprungswertes verringert werden`, `Je nach Beschaffenheit eines Knotens kann die Bruchlast um bis zu 10 Prozent verringert werden`],
    correct: 0,
    exp: `Knoten können die Bruchlast einer Leine bis auf die Hälfte reduzieren.`,
    ref: `Seemannschaft`
  },
  {
    id: 41, cat: `jacht`,
    q: `Welche Angaben gehören in ein Logbuch?`,
    opts: [`Lediglich Angaben zum Kurs und zur Geschwindigkeit`, `Lediglich Angaben zur momentanen Position und geplanten Fahrt`, `Lediglich Angaben zur Crew und Kabinenbelegung`, `Alle Angaben, die die Schiffsführung betreffen`],
    correct: 3,
    exp: `Alle Angaben, die die Schiffsführung betreffen, gehören ins Logbuch.`,
    ref: `Rechtskunde`
  },
  {
    id: 42, cat: `jacht`,
    q: `Ist diese Klampe korrekt belegt?`,
    opts: [`Nein, dieser Palstek ist nicht korrekt geknüpft`, `Nein, eine Klampe sollte nicht mit einem Palstek belegt werden`, `Ja, diese Klampe ist korrekt belegt`, `Nein, an einer Klampe muss ein Palstek immer mit einem halben Schlag gesichert werden`],
    correct: 1,
    exp: `Eine Klampe wird nicht mit einem Palstek belegt - das ist unseemännisch.`,
    ref: `Seemannschaft`
  },
  {
    id: 43, cat: `jacht`,
    q: `Wie befestigen Sie Ihre Ankerkette an der Jacht nachdem der Anker eingefahren wurde?`,
    opts: [`Direkt an der Ankerwinsch mit Hilfe des Kettenstoppers`, `Die Ankerkette wird mit Hilfe eines Palsteks an einer Klampe belegt`, `Gar nicht, die in der Ankerwinsch eingebaute Kettenbremse reicht vollkommen aus`, `Mit Hilfe einer Leine an einer Klampe, um die Ankerwinsch zu entlasten`],
    correct: 3,
    exp: `Mit einer Leine an einer Klampe, um die Ankerwinsch zu entlasten.`,
    ref: `Ankern`
  },
  {
    id: 44, cat: `jacht`,
    q: `Was ist bei Manövern mit Bugstrahlruder zu beachten?`,
    opts: [`Bei Benutzung des Bugstrahlruders darf das normale Ruder nicht mehr verwendet werden, da es störende Einflüsse hat`, `Lang andauerndes Benutzen erhöht den Kraftstoffverbrauch wesentlich`, `Lang andauernde Benutzung des Bugstrahlruders kann dieses überhitzen`, `Bei der Verwendung des Bugstrahlruders ist nichts besonderes zu beachten`],
    correct: 2,
    exp: `Bugstrahlruder kann bei längerer Benutzung überhitzen.`,
    ref: `Jachtbedienung`
  },
  {
    id: 45, cat: `jacht`,
    q: `Was ist besonders zu beachten, wenn Sie mit dem Heck zur Mole liegen?`,
    opts: [`Dass noch genügend Platz für das Beiboot bis zur Mole gelassen wird`, `Dass alle Fender am Heck des Schiffes montiert werden`, `Dass die leeseitige Achterleine besonders stärker gespannt ist als die luvseitige`, `Dass durch möglicherweise rasch geringer werdende Wassertiefe das Ruderblatt den Grund berührt`],
    correct: 3,
    exp: `Heck zur Mole: Wassertiefe kann rasch geringer werden, Ruderblatt kann Grund berühren.`,
    ref: `Anlegemanöver`
  },
  {
    id: 46, cat: `jacht`,
    q: `Wie sollte eine Ankerleine beschaffen sein?`,
    opts: [`Nicht dehnbar und schwimmfähig`, `Dehnbar und nicht schwimmfähig`, `Nicht dehnbar und nicht schwimmfähig`, `Dehnbar und schwimmfähig`],
    correct: 1,
    exp: `Ankerleine: dehnbar (fängt Rucke ab) und nicht schwimmfähig (sinkt ab).`,
    ref: `Ankern`
  },
  {
    id: 47, cat: `jacht`,
    q: `Hat Salzwasser eine Auswirkung auf Tauwerk aus Kunstfasern?`,
    opts: [`Nein, Salzwasser hat keine Auswirkung auf eine Kunstfaserleine`, `Ja, das im Wasser enthaltene Salz kann die Fasern einer Leine beschädigen und damit die Bruchlast einer Leine verringern`, `Ja, durch UV-Strahlung (Sonnenlicht) verändert Salz die chemischen Eigenschaften von Kunstfasern`, `Ja, durch das getrocknete Salz bildet sich eine Schutzschicht um den Mantel einer Leine`],
    correct: 1,
    exp: `Ja, Salz kann Kunstfasern beschädigen und die Bruchlast verringern.`,
    ref: `Seemannschaft`
  },
  {
    id: 48, cat: `jacht`,
    q: `Was beachten Sie, wenn Sie eine kleinere Segeljacht abschleppen?`,
    opts: [`Die Rumpfgeschwindigkeit der größeren Jacht darf nicht überschritten werden`, `Es muss eine kleiner dimensionierte Schleppleine verwendet werden, um das Schleppgewicht zu reduzieren`, `Die Rumpfgeschwindigkeit der kleineren Jacht darf nicht überschritten werden`, `Es muss nichts besonderes beachtet werden, die Fahrt kann auch im Schlepp normal fortgesetzt werden`],
    correct: 2,
    exp: `Abschleppen: Rumpfgeschwindigkeit der kleineren Jacht nicht überschreiten.`,
    ref: `Schleppfahrt`
  },
  {
    id: 49, cat: `jacht`,
    q: `Was überprüfen Sie bei der Rettungsinsel?`,
    opts: [`Das Ablaufdatum der in der Rettungsinsel enthaltenen Lebensmittel`, `Das Überprüfungsdatum`, `Die Dichtheit der Auftriebskörper`, `Das Herstellerdatum`],
    correct: 1,
    exp: `Das Überprüfungsdatum der Rettungsinsel - regelmäßig alle 1-3 Jahre.`,
    ref: `Sicherheit`
  },
  {
    id: 50, cat: `jacht`,
    q: `Nach welchen Kriterien wählen Sie Ihren Ankerplatz in Hinblick auf Wind und Wellen?`,
    opts: [`Bei einem luvseitigen Ankerplatz unbedingt Landfeste ausbringen`, `Wenn möglich, einen Ankerplatz an der Leeseite einer Küste wählen`, `Wind und Wellen spielen für die Wahl des Ankerplatzes keine Rolle`, `Wenn möglich, einen Ankerplatz an der Luvseite einer Küste wählen`],
    correct: 1,
    exp: `Ankerplatz an der Leeseite einer Küste - geschützt vor Wind und Wellen.`,
    ref: `Ankern`
  },
  {
    id: 51, cat: `technik`,
    q: `Welches Seeventil sollte während der Fahrt nicht geschlossen werden?`,
    opts: [`Das Seeventil für die Bilgepumpe`, `Während der Fahrt müssen immer alle Seeventile geschlossen werden`, `Das Seeventil für den Fäkalientank`, `Das Seeventil für die Maschinenkühlung`],
    correct: 3,
    exp: `Das Seeventil für die Maschinenkühlung muss offen bleiben - sonst überhitzt die Maschine.`,
    ref: `Schiffstechnik`
  },
  {
    id: 52, cat: `technik`,
    q: `Warum gibt es Jachten mit 24-Volt-Bordstrom?`,
    opts: [`Weil 24-Volt-Bordstrom weniger Batterien benötigt`, `Weil 24-Volt-Spannung bei Jachten üblich und daher die Elektronik billiger ist`, `Weil 24-Volt-Batterien schneller geladen werden können`, `Weil bei doppelter Spannung nur die Hälfte des Stroms (Ampere) für die gleiche Leistung entnommen werden muss`],
    correct: 3,
    exp: `Bei doppelter Spannung (24V) braucht man nur halben Strom für gleiche Leistung (P=U*I).`,
    ref: `Elektrik`
  },
  {
    id: 53, cat: `technik`,
    q: `Wie können Sie den Stromverbrauch eines elektrischen Geräts errechnen?`,
    opts: [`Anhand der Formel: Elektrische Leistung (Watt) = Stromspannung U (Volt) / Stromstärke I (Ampere)`, `Anhand der Formel: Elektrische Leistung (Watt) = Stromspannung U (Volt) x Stromstärke I (Ampere)`, `Anhand der Formel: Stromverbrauch (Amperestunden) = Stromspannung U (Volt) x Zeit (Minuten)`, `Gar nicht, der Stromverbrauch ist nicht vorhersehbar`],
    correct: 1,
    exp: `P(W) = U(V) × I(A) - Ohmsches Gesetz für Leistung.`,
    ref: `Elektrik`
  },
  {
    id: 54, cat: `technik`,
    q: `Was bewirkt die Parallelschaltung von zwei 12 V / 100 Ah-Bleiakkumulatoren?`,
    opts: [`Doppelte Spannung bei gleicher Kapazität`, `Doppelte Spannung bei doppelter Kapazität`, `Doppelte Kapazität bei gleicher Spannung`, `Weder Kapazität noch Spannung wird verändert, jedoch erzielt man eine höhere Ausfallssicherheit`],
    correct: 2,
    exp: `Parallelschaltung: Kapazitäten addieren (2×100Ah=200Ah), Spannung bleibt 12V.`,
    ref: `Elektrik`
  },
  {
    id: 55, cat: `technik`,
    q: `Ist es sinnvoll, die Maschine einer Jacht längere Zeit bei starker Krängung zu betreiben?`,
    opts: [`Krängung spielt für Jachtmaschinen keine Rolle`, `Nein, weil der Propeller aus dem Wasser ragt`, `Nein, weil die Maschine dadurch einen größeren Radeffekt verursacht`, `Nein, weil dadurch die Schmierung der Maschine ausfallen kann`],
    correct: 3,
    exp: `Bei starker Krängung kann die Schmierung der Maschine ausfallen - Motorschaden!`,
    ref: `Schiffstechnik`
  },
  {
    id: 56, cat: `technik`,
    q: `Was ist der Vorteil von Ottomotoren?`,
    opts: [`In der Regel geringeres Gewicht und geringerer Hubraum im Vergleich zu Dieselmaschinen`, `In der Regel ein geringerer Verbrauch gegenüber Dieselmaschinen`, `Es ist keine Fremdzündung erforderlich`, `Es sind keine Ventile erforderlich`],
    correct: 0,
    exp: `Ottomotoren haben geringeres Gewicht und geringeren Hubraum als Dieselmotoren.`,
    ref: `Motoren`
  },
  {
    id: 57, cat: `technik`,
    q: `Welches Ventil sollte immer geschlossen sein, wenn Sie den Gasherd nicht verwenden?`,
    opts: [`Das Gasventil am Gasbrenner`, `Gasventile brauchen nicht geschlossen zu werden, da Gasflaschen ohnehin automatische Rückschlagventile eingebaut haben`, `Das Gasventil an der Gasflasche`, `Das Gasventil am Gasofen`],
    correct: 2,
    exp: `Das Gasventil an der Gasflasche schließen - Gas ist schwerer als Luft, Explosionsgefahr.`,
    ref: `Gasanlage`
  },
  {
    id: 58, cat: `technik`,
    q: `Was kontrollieren Sie nach dem Starten der Maschine?`,
    opts: [`Ob der Motorölstand korrekt ist`, `Ob Wasser aus dem Auspuff ausgestoßen wird`, `Ob genügend Treibstoff im Tank ist`, `Ob das Seeventil für die Kühlung geöffnet ist`],
    correct: 1,
    exp: `Wasser muss aus dem Auspuff austreten - Zeichen für funktionierende Kühlung.`,
    ref: `Schiffstechnik`
  },
  {
    id: 59, cat: `technik`,
    q: `Wie verhalten Sie sich, wenn Sie ihren Innenbordmotor betanken wollen?`,
    opts: [`Maschine starten, damit die Treibstofföffnung entlüftet wird`, `Maschine aus, kein offenes Licht oder Feuer`, `Kein offenes Feuer, vor dem Tanken die Tanköffnung erden`, `Treibstoffhahn schließen und kein offenes Feuer`],
    correct: 1,
    exp: `Maschine aus, kein offenes Licht oder Feuer - Benzindämpfe sind explosiv.`,
    ref: `Tanken`
  },
  {
    id: 60, cat: `technik`,
    q: `Was ist zu beachten, wenn Sie einen Ottoinnenbordmotor starten wollen?`,
    opts: [`Dass der Maschinenraum entlüftet werden muss`, `Dass der Treibstoffhahn geschlossen wird`, `Dass mindestens eine Minute lang vorgeglüht werden muss`, `Dass das Seeventil zur Maschinenkühlung geschlossen wird`],
    correct: 0,
    exp: `Vor dem Starten eines Ottomotors muss der Maschinenraum entlüftet werden.`,
    ref: `Motoren`
  },
  {
    id: 61, cat: `technik`,
    q: `Ihre Maschine startet nicht. Was könnte die Ursache sein?`,
    opts: [`Der Hauptschalter für die Bordstrombatterien ist ausgeschaltet`, `Das Seeventil für die Maschinenkühlung ist geschlossen`, `Es befindet sich eine Leine im Propeller`, `Der Treibstoffhahn ist geschlossen`],
    correct: 3,
    exp: `Geschlossener Treibstoffhahn ist eine häufige Startverhinderer-Ursache.`,
    ref: `Motoren`
  },
  {
    id: 62, cat: `technik`,
    q: `Wieviel Strom fließt, wenn Sie eine Glühbirne mit 24 Watt Leistung mit 12 Volt Spannung betreiben?`,
    opts: [`2 Ohm`, `1 Ampere`, `24 Volt`, `2 Ampere`],
    correct: 3,
    exp: `I = P/U = 24W/12V = 2A.`,
    ref: `Elektrik`
  },
  {
    id: 63, cat: `technik`,
    q: `Was ist zu beachten, wenn Sie eine Innenborddieselmaschine starten wollen?`,
    opts: [`Dass der Maschinenraum entlüftet wird`, `Ob der Treibstoffhahn geöffnet ist`, `Dass das Seeventil für die Motorkühlung geschlossen ist`, `Dass keine Leine im Wasser ist`],
    correct: 1,
    exp: `Beim Start eines Dieselmotors prüfen, ob der Treibstoffhahn geöffnet ist.`,
    ref: `Motoren`
  },
  {
    id: 64, cat: `technik`,
    q: `Wie wird der Auspuff gekühlt?`,
    opts: [`Auf Jachten ist eine Auspuffkühlung nicht notwendig`, `Bei einem 2-Kreis-Kühlsystem mit dem 2. internen Kühlkreislauf, sonst mit Luft`, `Durch ein Gebläse mit Luft`, `Mit Seewasser`],
    correct: 3,
    exp: `Der Auspuff wird mit Seewasser gekühlt (nasser Auspuff).`,
    ref: `Motoren`
  },
  {
    id: 65, cat: `technik`,
    q: `Was ist eine Stopfbuchse?`,
    opts: [`Eine Öldichtung beim Getriebe`, `Eine Dichtung bei der Durchführung der Treibstoffleitung in den Maschinenraum`, `Eine Wellendichtung bei Booten mit Wellenantrieb`, `Eine Dichtung zwischen Impeller und Wärmetauscher im Kühlsystem`],
    correct: 2,
    exp: `Stopfbuchse = Wellendichtung bei Booten mit Wellenantrieb.`,
    ref: `Schiffstechnik`
  },
  {
    id: 66, cat: `technik`,
    q: `Wie entsorgen Sie nach einem Ölwechsel ihr Altöl?`,
    opts: [`In wasserdichten Behältnissen auf See`, `Mit ausreichend Ölbindemittel darf Motoröl ins Meer eingebracht werden`, `Motoröl darf außerhalb der 12-Seemeilen-Grenze ins Meer eingebracht werden`, `An gekennzeichneten Altöl-Sammelstellen`],
    correct: 3,
    exp: `Altöl ausschließlich an gekennzeichneten Altöl-Sammelstellen entsorgen.`,
    ref: `Umweltschutz`
  },
  {
    id: 67, cat: `technik`,
    q: `Was ist zu beachten, wenn Sie bei einer Dieselmaschine den Tank leer gefahren haben?`,
    opts: [`Dass die Zündkerzen der Dieselmaschine gereinigt werden`, `Dass nach dem Tanken die Treibstoffleitungen entlüftet werden`, `Dass der Motorraum ausreichend entlüftet wird (Explosionsgefahr)`, `Dass die Einspritzdüsen mindestens 5 Minuten lang mit Diesel gespült werden müssen`],
    correct: 1,
    exp: `Nach leerem Dieseltank: Treibstoffleitungen entlüften.`,
    ref: `Motoren`
  },
  {
    id: 68, cat: `technik`,
    q: `Was ist zu beachten, wenn Sie einen Benzininnenbordmotor starten wollen?`,
    opts: [`Dass der Maschinenraum vor dem Starten der Maschine entlüftet werden muss`, `Dass das Seeventil für die Maschinenkühlung erst geöffnet wird, nachdem die Maschine gestartet wurde`, `Dass ausreichend lange vorgeglüht wird`, `Dass der Luftfilter ausreichend mit Filteröl getränkt ist`],
    correct: 0,
    exp: `Benzininnenbordmotor: Maschinenraum vor dem Start entlüften (Explosionsgefahr).`,
    ref: `Motoren`
  },
  {
    id: 69, cat: `technik`,
    q: `Was gehört ins Bord-WC?`,
    opts: [`Ausschließlich Fäkalien, Toilettpapier und Wasser`, `Ausschließlich Fäkalien, Wasser und Lebensmittelabfälle`, `Ausschließlich Fäkalien und Wasser`, `Im Bord-WC kann bedenkenlos der gesamte Abfall entsorgt werden, wenn die Jacht einen Fäkalientank hat`],
    correct: 2,
    exp: `Ins Bord-WC gehören ausschließlich Fäkalien und Wasser.`,
    ref: `Schiffstechnik`
  },
  {
    id: 70, cat: `technik`,
    q: `Was könnte weißer Auspuffrauch bedeuten?`,
    opts: [`Schlechte Kraftstoffverbrennung. Der Kraftstoff im Zylinder wird schlecht verbrannt`, `Wasserdampf. Es dringt Wasser in den Zylinder ein`, `Verbranntes Motoröl. Es wird Motoröl im Zylinder verbrannt`, `Weißer Rauch kann vor allem bei älteren Maschinen vorkommen und ist kein Grund zur Besorgnis`],
    correct: 1,
    exp: `Weißer Rauch = Wasserdampf, Wasser dringt in den Zylinder (Zylinderkopfdichtung).`,
    ref: `Motoren`
  },
  {
    id: 71, cat: `navigation`,
    q: `Mit welchen Daten muss der Steuerkompass berichtigt werden?`,
    opts: [`Mit COG und SOG`, `Mit Wind- und Stromabdrift`, `Mit Missweisung und Ablenkung`, `Mit den Berichtigungen aufgrund unterschiedlicher Bezugssysteme von GPS und Seekarte`],
    correct: 2,
    exp: `Steuerkompass mit Missweisung (Deklination) und Ablenkung (Deviation) berichtigen.`,
    ref: `Navigation`
  },
  {
    id: 72, cat: `navigation`,
    q: `Wie groß sollte der horizontale Aussendebereich eines RADAR-Gerätes sein?`,
    opts: [`So groß wie möglich, damit der gleichzeitig abgetastete Bereich so groß wie möglich ist`, `So klein wie möglich, damit die Auflösung so groß wie möglich ist`, `So groß wie möglich, damit die Auflösung so groß wie möglich ist`, `So groß wie möglich, damit die Auflösung so klein wie möglich ist`],
    correct: 1,
    exp: `RADAR-Keule möglichst schmal für beste Auflösung.`,
    ref: `Navigation - RADAR`
  },
  {
    id: 73, cat: `navigation`,
    q: `Ist ein nautisches Fernglas mit einem Peilkompass ausgestattet?`,
    opts: [`Ein nautisches Fernglas kann mit einem Peilkompass ausgestattet sein, es muss aber nicht`, `In ein nautisches Fernglas kann kein Peilkompass eingebaut werden`, `Ja, Ferngläser ohne Peilkompass sind nicht für nautische Zwecke geeignet`, `Nein, nautische Ferngläser sind nie mit einem Peilkompass ausgestattet, da dieser viel zu ungenau wäre`],
    correct: 0,
    exp: `Nautisches Fernglas kann einen Peilkompass haben, muss aber nicht.`,
    ref: `Navigation`
  },
  {
    id: 74, cat: `navigation`,
    q: `Kann eine Position vom GPS direkt in eine kroatische Seekarte übertragen werden?`,
    opts: [`Ja, es gibt keine Unterschiede`, `Nein, Positionen und Koordinaten vom GPS müssen auf Grund verschiedener Bezugsellipsoide auf der kroatischen Seekarte berichtigt werden`, `Ja, die Unterschiede sind für die Berücksichtigung in der Seefahrt zu gering`, `Nein, das Koordinatensystem vom GPS ist nicht kompatibel mit dem Koordinatensystem kroatischer Seekarten`],
    correct: 1,
    exp: `Kroatische Seekarten nutzen anderes Bezugsellipsoid (Bessel) - GPS-Position muss berichtigt werden.`,
    ref: `Navigation`
  },
  {
    id: 75, cat: `navigation`,
    q: `Ist die Ausrüstung einer Jacht mit einer Peilscheibe im Fahrbereich 2 verpflichtend?`,
    opts: [`Nur, wenn kein Kompass an Bord ist`, `Obwohl Peilscheiben in der Schifffahrt beinahe keine Anwendung mehr finden, sind sie auf österreichischen Jachten vorgeschrieben`, `Ja, Peilscheiben sind zwingend vorgeschrieben`, `Nein, Peilscheiben sind für keinen Fahrbereich vorgeschrieben und finden in der Sportschifffahrt auch beinahe keine Verwendung mehr`],
    correct: 3,
    exp: `Peilscheiben sind heute nicht mehr vorgeschrieben und kaum noch in Verwendung.`,
    ref: `Navigation`
  },
  {
    id: 76, cat: `navigation`,
    q: `Ihr RADAR ist auf den Head-Up-Modus eingestellt. Was bedeutet das?`,
    opts: [`Die RADAR-Anzeige ist auf den Schiffskurs ausgerichtet`, `Die RADAR-Anzeige ist auf die Schiffslängsachse ausgerichtet`, `Die RADAR-Anzeige zeigt nur Ziele an, die sich recht voraus befinden`, `Die RADAR-Anzeige ist auf rechtweisend Nord ausgerichtet`],
    correct: 1,
    exp: `Head-Up Modus: RADAR-Anzeige auf Schiffslängsachse ausgerichtet.`,
    ref: `Navigation - RADAR`
  },
  {
    id: 77, cat: `navigation`,
    q: `Wie wird Kurs und Geschwindigkeit vom Strom beeinflusst?`,
    opts: [`Der Kurs wird immer in Richtung Strom abgelenkt, die Geschwindigkeit nimmt mit dem Strom zu, gegen den Strom ab`, `Der Kurs wird immer gegen die Richtung des Stroms abgelenkt, die Geschwindigkeit nimmt mit dem Strom zu, gegen den Strom ab`, `Strom hat keine Auswirkung auf den Kurs, die Geschwindigkeit nimmt mit dem Strom zu, gegen den Strom ab`, `Strom hat keine Auswirkung auf Kurs und Geschwindigkeit`],
    correct: 0,
    exp: `Strom lenkt Kurs ab, Geschwindigkeit: mit Strom zu, gegen Strom ab.`,
    ref: `Navigation`
  },
  {
    id: 78, cat: `navigation`,
    q: `Was wird als Springzeit bezeichnet?`,
    opts: [`Die Zeit von abgeschwächten Tidenhüben bei Vollmond und Neumond`, `Die Zeit von abgeschwächten Tidenhüben bei Halbmond`, `Die Zeit von verstärkten Tidenhüben bei Vollmond und Neumond`, `Die Zeit von verstärkten Tidenhüben bei Halbmond`],
    correct: 2,
    exp: `Springzeit = verstärkte Tidenhübe bei Voll- und Neumond.`,
    ref: `Gezeiten`
  },
  {
    id: 79, cat: `navigation`,
    q: `Was bedeutet der Modus magnetic bei einem elektronischen Kompass?`,
    opts: [`Dass der magnetisch elektronische Kompass in Betrieb ist`, `Dass der Kompass auf magnetisch Nord ausgerichtet ist`, `Dass der elektronische Kompass gerade den magnetischen Fix verloren hat`, `Dass der elektronische Kompass starken magnetischen Einflüssen unterworfen ist`],
    correct: 1,
    exp: `Modus magnetic = Kompass zeigt magnetisch Nord (nicht geografisch).`,
    ref: `Navigation`
  },
  {
    id: 80, cat: `navigation`,
    q: `Was wird mit dem graphischen Tidenkalender ermittelt?`,
    opts: [`Ein graphischer Tidenkalender stellt nur einen graphischen Verlauf der Tide dar. Es können daraus keine Werte ermittelt werden`, `Mit dem graphischen Tidenkalender können Hoch- und Niedrigwasserzeiten ermittelt werden`, `Mit einem graphischen Tidenkalender können Mond- und Sonnenfinsternisse berechnet werden`, `Mit einem graphischen Tidenkalender können die Berichtigungswerte der betreffenden Anschlussorte berechnet werden`],
    correct: 1,
    exp: `Graphischer Tidenkalender liefert Hoch- und Niedrigwasserzeiten.`,
    ref: `Gezeiten`
  },
  {
    id: 81, cat: `navigation`,
    q: `Wie können Sie den Herausgeber einer Seekarte bestimmen?`,
    opts: [`Der Herausgeber ist im amtlichen Herausgeberverzeichnis angeführt`, `Der Herausgeber ist in der Legende der Seekarte angegeben`, `Der Herausgeber ist in der Nummer der Seekarte kodiert (zB 17 für das kroatische hydrographische Institut)`, `Der Herausgeber einer Seekarte ist auf der Seekarte nicht verzeichnet und muss beim Kauf erfragt werden`],
    correct: 1,
    exp: `Der Herausgeber einer Seekarte steht in der Legende.`,
    ref: `Navigation`
  },
  {
    id: 82, cat: `navigation`,
    q: `Woher können Sie den Gezeitenkalender für Venedig beziehen?`,
    opts: [`Gezeitenkalender sind der Berufsschifffahrt vorbehalten und können daher nur von dieser bezogen werden`, `Unter anderem aus jedem Fachbuchhandel`, `Unter anderem aus dem Internet`, `Die Daten können über Navtex bezogen werden`],
    correct: 2,
    exp: `Gezeitenkalender unter anderem aus dem Internet beziehbar.`,
    ref: `Navigation`
  },
  {
    id: 83, cat: `navigation`,
    q: `Womit wird die Luftfeuchtigkeit gemessen?`,
    opts: [`Mit einem Anemometer`, `Mit einem Thermometer`, `Mit einem Barometer`, `Mit einem Hygrometer`],
    correct: 3,
    exp: `Luftfeuchtigkeit wird mit dem Hygrometer gemessen.`,
    ref: `Wetterkunde`
  },
  {
    id: 84, cat: `navigation`,
    q: `Was ist die INT1?`,
    opts: [`Ein internationales Abkommen, das die Symbole aller Seekarten vereinheitlichen soll`, `Ein Verzeichnis aller Herausgeber von Seekarten`, `Ein Katalog für amtliche britsche Seekarten`, `Eine Zeichen- und Symbolerklärung für Seekarten`],
    correct: 3,
    exp: `INT1 = Zeichen- und Symbolerklärung für Seekarten (International).`,
    ref: `Navigation`
  },
  {
    id: 85, cat: `navigation`,
    q: `Was ist ein Barograph?`,
    opts: [`Ein Gerät, das die Lufttemperatur misst und die gemessenen Werte über eine bestimmte Zeitspanne anzeigt`, `Ein Gerät, das den Luftdruck misst und die gemessenen Werte für eine bestimmte Zeitspanne anzeigt`, `Ein Gerät, das die Windgeschwindigkeit misst und die gemessenen Werte über eine bestimmte Zeitspanne anzeigt`, `Ein Gerät, das die Luftfeuchtigkeit misst und die gemessenen Werte über eine bestimmte Zeitspanne anzeigt`],
    correct: 1,
    exp: `Barograph = Gerät zur Aufzeichnung des Luftdrucks über die Zeit.`,
    ref: `Wetterkunde`
  },
  {
    id: 86, cat: `navigation`,
    q: `Welche Kräfte verursachen Gezeiten?`,
    opts: [`Die Gravitation des Mondes und der Sonne`, `Die Fliehkraft, die beim Umlauf der Erde um die Sonne entsteht`, `Gezeiten entstehen durch Auswirkungen von Sonnenwinden auf höhere Atmosphärenschichten`, `Die Kontinentaldrift der Kontinentalplatten auf der Erdkugel`],
    correct: 0,
    exp: `Gezeiten entstehen durch die Gravitationskräfte von Mond und Sonne.`,
    ref: `Gezeiten`
  },
  {
    id: 87, cat: `navigation`,
    q: `Mit welchen Berichtigungen sollte der Steuerkompass korrigiert werden?`,
    opts: [`Mit Fahrt über Grund und Fahrt durchs Wasser`, `Mit Missweisung und Windabdrift`, `Mit Ablenkung und Stromabdrift`, `Mit Missweisung und Ablenkung`],
    correct: 3,
    exp: `Steuerkompass wird mit Missweisung und Ablenkung berichtigt.`,
    ref: `Navigation`
  },
  {
    id: 88, cat: `navigation`,
    q: `Was kontrollieren Sie bei der Übernahme einer Jacht im Hinblick auf das Echolot?`,
    opts: [`Ob das Echolot mit dem GPS verbunden ist`, `Ob der Echolotgeber lotrecht im Schiff eingebaut ist`, `Ob bei dem Echolot ein sogenannter Offset eingestellt ist`, `Ob das Echolot über Funk mit den Werten der herrschenden Tide berichtigt wird`],
    correct: 2,
    exp: `Bei Übernahme prüfen: ob beim Echolot ein Offset eingestellt ist.`,
    ref: `Navigation`
  },
  {
    id: 89, cat: `navigation`,
    q: `Wie werden Peilungen mit RADAR im Head-Up-Modus angegeben?`,
    opts: [`Als magnetische Peilungen`, `Als missweisende Peilungen`, `Als Seitenpeilungen`, `Als rechtweisende Peilungen`],
    correct: 2,
    exp: `Head-Up: Peilungen werden als Seitenpeilungen angegeben.`,
    ref: `Navigation - RADAR`
  },
  {
    id: 90, cat: `navigation`,
    q: `Was ist ein Meridian?`,
    opts: [`Ein beliebiger halber Großkreis auf der Erdoberfläche`, `Ein halber Großkreis auf der Erdoberfläche vom Nordpol zum Südpol`, `Ein Kreis auf der Erdoberfläche parallel zum Äquator`, `Ein ganzer Großkreis auf der Erdoberfläche, der die Pole miteinander verbindet`],
    correct: 1,
    exp: `Meridian = halber Großkreis vom Nord- zum Südpol.`,
    ref: `Navigation`
  },
  {
    id: 91, cat: `navigation`,
    q: `Welche Tafelwerke können zur Ermittlung von Hoch- und Niedrigwasserzeiten und Höhen verwendet werden?`,
    opts: [`Hafenhandbücher`, `Seekarten`, `Graphische Tidenkalender`, `Seetidenkarten`],
    correct: 2,
    exp: `Graphische Tidenkalender liefern Hoch-/Niedrigwasserzeiten und -höhen.`,
    ref: `Gezeiten`
  },
  {
    id: 92, cat: `navigation`,
    q: `Ist die Missweisung in allen Seegebieten immer die gleiche?`,
    opts: [`Nein, der Wert der Missweisung ist vom gerade anliegenden Kurs zu entnehmen`, `Nein, der Wert der Missweisung ändert sich je nach Standort und ist der betreffenden Seekarte zu entnehmen`, `Ja, die Missweisung ist für alle Seegebiete gleich, ändert sich allerdings im Jahresverlauf`, `Ja, der Wert der Missweisung ist für alle Seegebiete gleich`],
    correct: 1,
    exp: `Missweisung ändert sich je nach Standort - aus der Seekarte entnehmen.`,
    ref: `Navigation`
  },
  {
    id: 93, cat: `navigation`,
    q: `Kann aus einer Besteckversetzung ein Strom abgeleitet werden?`,
    opts: [`Nein, aus einer Besteckversetzung kann man keine Aussage über einen eventuellen Strom machen`, `Ja, Distanz der Besteckversetzung und Stromgeschwindigkeit sind gleich, die Stromrichtung muss aber noch auf eine Stunde umgerechnet werden`, `Nein, ein Strom ist ausschließlich von der Batteriekapazität abhängig`, `Ja, Richtung der Besteckversetzung und Strom ist gleich, die Stromgeschwindigkeit muss allerdings auf eine Stunde umgerechnet werden`],
    correct: 3,
    exp: `Ja: Richtung der Besteckversetzung = Stromrichtung, Geschwindigkeit auf 1h umrechnen.`,
    ref: `Navigation`
  },
  {
    id: 94, cat: `navigation`,
    q: `Was wird mit dem graphischen Tidenkalender ermittelt?`,
    opts: [`Mit einem graphischen Tidenkalender können Mond- und Sonnenfinsternisse berechnet werden`, `Mit dem graphischen Tidenkalender können Hoch- und Niedrigwasserhöhen ermittelt werden`, `Mit einem graphischen Tidenkalender können die Berichtungswerte der betreffenden Anschlussorte berechnet werden`, `Ein graphischer Tidenkalender stellt nur einen graphischen Verlauf der Tide dar. Es können daraus keine Werte ermittelt werden`],
    correct: 1,
    exp: `Graphischer Tidenkalender: Hoch- und Niedrigwasserhöhen.`,
    ref: `Gezeiten`
  },
  {
    id: 95, cat: `navigation`,
    q: `Um welche Werte werden Kurse nach dem Steuerkompass berichtigt?`,
    opts: [`Die Fahrt über Grund`, `Unter anderem die Missweisung und die Ablenkung`, `Der Kurs über Grund`, `Die Fahrt durchs Wasser`],
    correct: 1,
    exp: `Kurse werden u.a. mit Missweisung und Ablenkung berichtigt.`,
    ref: `Navigation`
  },
  {
    id: 96, cat: `navigation`,
    q: `Was könnte eine Besteckversetzung verursachen?`,
    opts: [`Ein alter nautischer Navigationszirkel`, `Ein stumpfer Bleistift`, `Ein nicht erkannter Strom`, `Ein defektes Echolot`],
    correct: 2,
    exp: `Ein nicht erkannter Strom verursacht Besteckversetzung.`,
    ref: `Navigation`
  },
  {
    id: 97, cat: `navigation`,
    q: `Was enthalten Funkverzeichnisse?`,
    opts: [`Funkverzeichnisse können über Navtex empfangen werden und geben Auskunft, welche Funkstationen in Reichweite sind`, `Angaben über bevorzugte Frequenzbereiche der Berufsschifffahrt in unterschiedlichen Seegebieten`, `Angaben über die unterschiedlichen Frequenzbereiche verschiedener Funkdienste (Seefunk, Flugfunk, etc.)`, `Unter anderem Angaben über Küstenfunkstationen`],
    correct: 3,
    exp: `Funkverzeichnisse enthalten u.a. Angaben über Küstenfunkstationen.`,
    ref: `Navigation`
  },
  {
    id: 98, cat: `navigation`,
    q: `Mit welcher Berichtigung sollte der Handpeilkompass korrigiert werden?`,
    opts: [`Mit der Ablenkung`, `Mit der Windabdrift`, `Mit der Missweisung`, `Mit der Stromabdrift`],
    correct: 2,
    exp: `Handpeilkompass wird nur mit Missweisung berichtigt (keine Bord-Ablenkung).`,
    ref: `Navigation`
  },
  {
    id: 99, cat: `navigation`,
    q: `Aus welchen Quellen können Sie Berichtigungen für Seekarten beziehen?`,
    opts: [`Unter anderem aus Meldungen über NAVTEX`, `Unter anderem aus Funkmeldungen über UKW`, `Unter anderem aus den Nachrichten für Seefahrer`, `Unter anderem aus den Berichtigungshandbüchern der hydrographischen Institute`],
    correct: 2,
    exp: `Berichtigungen für Seekarten u.a. aus den Nachrichten für Seefahrer.`,
    ref: `Navigation`
  },
  {
    id: 100, cat: `navigation`,
    q: `Wie wird die Geschwindigkeit einer Jacht auf See angegeben?`,
    opts: [`In Knoten (Seemeilen pro Stunde)`, `In Meter pro Sekunde`, `In Seemeilen pro Tag`, `In Kilometer pro Stunde`],
    correct: 0,
    exp: `Geschwindigkeit auf See: Knoten = Seemeilen pro Stunde.`,
    ref: `Navigation`
  },
  {
    id: 101, cat: `navigation`,
    q: `Wie werden mit RADAR Entfernungen gemessen?`,
    opts: [`Mittels Laufzeitmessung von Laserstrahlen`, `Mittels Laufzeitmessung von hochfrequenten, elektromagnetischen Wellen`, `Mittels Laufzeitmessung von Ultraschallsignalen`, `Mittels Veränderung der Frequenz von elektromagnetischen Wellen auf Grund des Doppler-Effektes`],
    correct: 1,
    exp: `RADAR misst Entfernungen durch Laufzeitmessung von hochfrequenten elektromagnetischen Wellen.`,
    ref: `Navigation - RADAR`
  },
  {
    id: 102, cat: `navigation`,
    q: `Weshalb können die elektronisch angezeigten Werte der Fahrt durchs Wasser fehlerhaft sein?`,
    opts: [`Durch einen herrschenden Strom können die Werte fehlerhaft sein`, `Die Werte können durch den Einfluss von Missweisung und Ablenkung fehlerhaft sein`, `Durch Verschmutzung des Sensors können die Werte fehlerhaft sein`, `Die elektronische Geschwindigkeitsmessung wird fortlaufend kompensiert und zeigt daher immer die korrekte Fahrt durchs Wasser an`],
    correct: 2,
    exp: `Verschmutzung des Sensors kann elektronische Geschwindigkeitsmessung verfälschen.`,
    ref: `Navigation`
  },
  {
    id: 103, cat: `navigation`,
    q: `Was bedeutet die Abkürzung FdW in der Navigation?`,
    opts: [`Fahrt der Wirksamkeit`, `Fahrt des Wassers (Strom)`, `Fahrt durch den Wind`, `Fahrt durchs Wasser`],
    correct: 3,
    exp: `FdW = Fahrt durchs Wasser.`,
    ref: `Navigation`
  },
  {
    id: 104, cat: `navigation`,
    q: `Woher können Sie eine Ablenkungstabelle beziehen?`,
    opts: [`Die Ablenkungstabelle wird vom Hersteller mit den Schiffspapieren übergeben`, `Die Ablenkungstabelle sollte vor Antritt der Fahrt bzw etwa alle 6 Monate selbst erstellt werden`, `Die Ablenkungstabelle ist Teil der Bedienungsanleitung des Schiffes`, `Die Ablenkungstabelle kann aus der Seekarte entnommen werden`],
    correct: 1,
    exp: `Ablenkungstabelle sollte vor Antritt bzw. alle 6 Monate selbst erstellt werden.`,
    ref: `Navigation`
  },
  {
    id: 105, cat: `navigation`,
    q: `Um welchen Wert werden Peilungen mit dem Handpeilkompass berichtigt?`,
    opts: [`Die Abdrift durch Strom`, `Die Missweisung`, `Die Ablenkung`, `Die Abdrift durch Wind`],
    correct: 1,
    exp: `Handpeilkompass-Peilungen werden mit der Missweisung berichtigt.`,
    ref: `Navigation`
  },
  {
    id: 106, cat: `navigation`,
    q: `Was ist eine Hundekurve?`,
    opts: [`Die Kursschwankungen, die durch Einwirkung des Seegangs entstehen`, `Eine Kurve, die gesteuert wird, wenn man bei der Zielfahrt die Stromabdrift berücksichtigt`, `Eine Kurve, die gefahren wird, wenn man aufgrund der Erdkrümmung den kürzest möglichen Kurs steuert`, `Eine lang gezogene Kurve, die gefahren wird, wenn bei einer Fahrt auf ein Ziel die Stromabdrift nicht berücksichtigt wird`],
    correct: 3,
    exp: `Hundekurve: gefahren, wenn Stromabdrift nicht berücksichtigt wird.`,
    ref: `Navigation`
  },
  {
    id: 107, cat: `navigation`,
    q: `Was beinhalten die Nachrichten für Seefahrer (NfS)?`,
    opts: [`In den NfS werden wichtige Ereignisse, Änderungen und Maßnahmen weltweit bekanntgegeben`, `In den NfS werden wichtige Informationen für das deutsche Küstenmeer sowie für die angrenzenden Gebieten der Nachbarstaaten bekanntgegeben`, `Die NfS enthalten Warnmeldungen über zeitlich begrenzte Gefahren für die Seefahrt weltweit`, `Die NfS enthalten Nachrichten über Ankerplätze und Hafenpläne an deutschen Küsten`],
    correct: 1,
    exp: `NfS = Nachrichten für deutsches Küstenmeer und angrenzende Gebiete.`,
    ref: `Navigation`
  },
  {
    id: 108, cat: `navigation`,
    q: `Wie kann das Alter einer Gezeit ermittelt werden?`,
    opts: [`Durch Beobachtung der Mondphasen. Springzeit zu Voll- und Neumond, Nippzeit zu Halbmond`, `Durch Beobachtung der Mondphasen. Springzeit zu Halbmond, Nippzeit zu Voll- und Neumond`, `Mit Bordmitteln gar nicht, da das Alter der Gezeit nur sehr schwer zu berechnen ist`, `Durch Berücksichtigung der Jahreszeit. Springzeit zu Sommer- und Winterbeginn, Nippzeit zu Tag- und Nachtgleichen`],
    correct: 0,
    exp: `Alter der Gezeit aus Mondphasen: Springzeit bei Voll-/Neumond, Nippzeit bei Halbmond.`,
    ref: `Gezeiten`
  },
  {
    id: 109, cat: `navigation`,
    q: `Was bedeutet die Abkürzung ETE?`,
    opts: [`Zu erwartende Kursabweichung`, `Zu erwartende Ankunftszeit`, `Zu erwartende Fahrzeit`, `Zu erwartende Stromabdrift`],
    correct: 2,
    exp: `ETE = Estimated Time Enroute = zu erwartende Fahrzeit.`,
    ref: `Navigation`
  },
  {
    id: 110, cat: `navigation`,
    q: `Ist es zwingend erforderlich, dass der elektronische Kompass des Autopiloten korrekt kompensiert ist?`,
    opts: [`Ja, ohne exakte Kompasseinstellung kann ein Autopilot nicht funktionieren`, `Nein, ein Autopilot erhält seine Kurse vom GPS und muss daher nicht kompensiert werden`, `Nein, da der Autopilot lediglich Kurs halten soll. Allerdings sollte man einen nicht kompensierten Autopiloten nicht zur Navigation verwenden`, `Nein, ein Autopilot verwendet einen elektronischen Kompass und hat damit keine Ablenkung`],
    correct: 2,
    exp: `Autopilot-Kompass muss nicht zwingend kompensiert sein - nur zum Kurshalten.`,
    ref: `Navigation`
  },
  {
    id: 111, cat: `recht`,
    q: `Was sind marine sensible Zonen?`,
    opts: [`Das sind Sondergebiete, in denen strengere Schutzvorschriften für das Einleiten von Öl bzw. Chemikalien sowie für das Absondern von Müll gelten`, `Alle Küstenbereiche weltweit bis zu einer Entfernung von 3 Seemeilen von der Küste`, `Alle Küstenbereiche weltweit bis zu einer Entfernung von 12 Seemeilen von der Küste`, `Das sind nationale Naturschutzgebiete`],
    correct: 0,
    exp: `Marine sensible Zonen = Sondergebiete nach MARPOL mit strengeren Schutzvorschriften.`,
    ref: `Rechtskunde`
  },
  {
    id: 112, cat: `recht`,
    q: `Was regelt das Seeschifffahrtsgesetz in Österreich?`,
    opts: [`Die Schifffahrt auf See für Fahrzeuge, die in Österreich zugelassen sind.`, `Die Schifffahrt auf See auf Fahrzeugen, auf denen sich österreichische Staatsbürger befinden`, `Die Schifffahrt auf See für Fahrzeuge auf denen der Schiffsführer Österreicher ist`, `Die Schifffahrt auf österreichischen Seen`],
    correct: 0,
    exp: `Österreichisches Seeschifffahrtsgesetz gilt für in Österreich zugelassene Fahrzeuge.`,
    ref: `Rechtskunde`
  },
  {
    id: 113, cat: `recht`,
    q: `Können die Regeln der KVR durch nationale Bestimmungen außer Kraft gesetzt werden?`,
    opts: [`Ja, bestimmte Regeln in der KVR haben nur in speziellen Schutzzonen Gültigkeit`, `Nein, es gibt neben der KVR keine nationalen Bestimmungen`, `Ja, in jedem Revier können die Regeln der KVR durch nationale Bestimmungen verändert, angepasst oder aufgehoben sein`, `Nein, alle Küstenstaaten haben sich verpflichtet, die KVR exakt umzusetzen`],
    correct: 2,
    exp: `KVR kann in jedem Revier durch nationale Bestimmungen verändert oder aufgehoben sein.`,
    ref: `Rechtskunde`
  },
  {
    id: 114, cat: `recht`,
    q: `Was ist für die Nationalität eines Seeschiffes maßgebend?`,
    opts: [`Nationalität des Schiffseigners`, `Ort der amtlichen Registrierung`, `Wohnort des Schiffsführers`, `Geburtsland des Schiffsführers`],
    correct: 1,
    exp: `Schiffsnationalität bestimmt sich nach dem Ort der amtlichen Registrierung.`,
    ref: `Rechtskunde`
  },
  {
    id: 115, cat: `recht`,
    q: `Was bedeutet tiefgangbehindert?`,
    opts: [`Tiefgangbehinderte Fahrzeuge können den Ausweichregeln der KVR aufgrund ihres Tiefgangs nicht nachkommen`, `Tiefgangbehinderte Fahrzeuge können den Ausweichregeln der KVR aufgrund ihrer Länge nicht nachkommen`, `Tiefgangbehinderte Fahrzeuge können den Ausweichregeln der KVR aufgrund eines Deffektes nicht nachkommen`, `Tiefgangbehinderte Fahrzeuge können den Ausweichregeln der KVR aufgrund ihrer Tätigkeit nicht nachkommen`],
    correct: 0,
    exp: `Tiefgangbehindert = kann Ausweichregeln wegen Tiefgangs nicht nachkommen.`,
    ref: `KVR`
  },
  {
    id: 116, cat: `recht`,
    q: `Müssen auf der Ostsee neue Jachten mit einem Fäkalientank ausgestattet sein?`,
    opts: [`Nein, Fäkalientanks sind für Jachten allgemein nicht verpflichtend`, `Ja, an der Ostsee sind Jachten, die über eine Schiffstoilette verfügen, mit einem Fäkalientank auszustatten`, `Nein, in der Ostsee gibt es keine solchen Bestimmungen`, `Auch in allen anderen Gewässern sind Fäkalientanks für Jachten mit einer Schiffstoilette vorgeschrieben`],
    correct: 1,
    exp: `Ja, auf der Ostsee sind Jachten mit Toilette mit Fäkalientank auszustatten.`,
    ref: `Umwelt`
  },
  {
    id: 117, cat: `recht`,
    q: `Sie wollen ein Land über den Seeweg betreten. Was ist unter anderem zu tun?`,
    opts: [`Unter anderem ist die Jacht bei der Haftpflichtversicherung abzumelden`, `Unter anderem muss die Anmeldung beim Zollhafen über Seefunk vorgenommen werden`, `Über den Seeweg darf jedes Land ohne besondere Formalitäten betreten werden`, `Unter anderem ist der nächst gelegene Zollhafen zur Durchführung derEinreiseformalitäten anzusteuern`],
    correct: 3,
    exp: `Nächstgelegenen Zollhafen zur Einreiseformalität anlaufen.`,
    ref: `Rechtskunde`
  },
  {
    id: 118, cat: `recht`,
    q: `Was regelt die SOLAS?`,
    opts: [`Internationale Ausrüstungspflicht mit elektronischen Hilfsmitteln`, `Internationale Regelungen zur Sicherheit des menschlichen Lebens auf See`, `Internationale Regelungen zur Abfallvermeidung auf See`, `Regelungen zur Kollisionsvermeidung auf See`],
    correct: 1,
    exp: `SOLAS = Internationale Regelungen zur Sicherheit des Lebens auf See.`,
    ref: `Rechtskunde`
  },
  {
    id: 119, cat: `recht`,
    q: `Wie entsorgen Sie Altöl auf See?`,
    opts: [`Ab einem Abstand von 200 Seemeilen von der Küste entfernt darf Öl ins Meer eingebracht werden`, `In wasserdichten Behältern kann Altöl im Meer versenkt werden`, `Mit ausreichend Ölbindemittel mischen und über Bord werfen`, `In dichten Behältnissen sammeln und im Hafen an geeigneter Sammelstelle abgeben`],
    correct: 3,
    exp: `Altöl in dichten Behältern sammeln und im Hafen abgeben.`,
    ref: `Umwelt`
  },
  {
    id: 120, cat: `recht`,
    q: `Wer ist für die Ordnung an Bord verantwortlich?`,
    opts: [`Der Schiffsführer`, `Das vom Schiffsführer dafür eingeteilte Crewmitglied`, `Für die Ordnung an Bord gibt es keine gesetzlichen Vorschriften`, `Die gesamte Mannschaft`],
    correct: 0,
    exp: `Der Schiffsführer ist für die Ordnung an Bord verantwortlich.`,
    ref: `Rechtskunde`
  },
  {
    id: 121, cat: `recht`,
    q: `In welcher Bestimmung ist festgehalten, mit welchen Seenotsignalen eine Jacht im Fahrbereich 2 ausgerüstet sein muss?`,
    opts: [`In der Wasserstraßenverkehrsordnung`, `Im Schifffahrtsgesetz`, `Im Pyrotechnikgesetz`, `In der Jachtzulassungsverordnung`],
    correct: 3,
    exp: `Seenotsignale FB2 sind in der Jachtzulassungsverordnung geregelt.`,
    ref: `Rechtskunde`
  },
  {
    id: 122, cat: `recht`,
    q: `Was ist das Hoheitsgebiet?`,
    opts: [`Der Küstenbereich bis 5 Seemeilen eines Staates`, `Der nationale Küstenbereich eines Staates, üblicherweise bis 300 Meter von der Küste entfernt`, `Der Teil des Meeres, auf das eine Nation Anspruch erhebt, üblicherweise 12 Seemeilen von der Küste entfernt`, `Das Hoheitsgebiet eines Staates endet genau an der Küste`],
    correct: 2,
    exp: `Hoheitsgebiet = üblicherweise 12 Seemeilen von der Küste.`,
    ref: `Rechtskunde`
  },
  {
    id: 123, cat: `recht`,
    q: `Zu was berechtigt der Schiffsführerschein für den Fahrbereich 2?`,
    opts: [`Zum Führen von Jachten weniger als 24 Meter Länge weltweit ohne weitere Einschränkung`, `Zum Führen von Jachten weniger als 24 Meter Länge bis zu 20 Seemeilen außerhalb jeder Küste`, `Zum Führen von Jachten bis 10 Meter Länge bis zu 3 Seemeilen außerhalb jeder Küste`, `Zum Führen von Jachten weniger als 24 Meter Länge bis zu 200 Seemeilen außerhalb jeder Küste`],
    correct: 1,
    exp: `FB2-Schein: Jachten <24m, bis 20 Seemeilen außerhalb jeder Küste.`,
    ref: `Rechtskunde`
  },
  {
    id: 124, cat: `recht`,
    q: `Ist das Einbringen von Kunststoff ins Meer laut MARPOL gestattet?`,
    opts: [`Nein, Kunststoff darf in keiner Entfernung zur Küste in Gewässer eingebracht werden`, `Erst ab einem Abstand von mindesten 12 Seemeilen zur Küste`, `Ja, da Kunststoffe verrotten, dürfen sie überall ins Meer eingeleitet werden`, `Erst ab einem Abstand von 20 Seemeilen zur Küste (Fahrtbereich 3)`],
    correct: 0,
    exp: `Kunststoff darf in keiner Entfernung ins Meer eingebracht werden (MARPOL).`,
    ref: `Umwelt`
  },
  {
    id: 125, cat: `recht`,
    q: `Ist ein Radarreflektor für Boote im FB 1 verpflichtend?`,
    opts: [`Nein, lt. Jachtzulassungsverordnung ist ein Radarreflektor für Fahrtbereich 1 Jachten nicht vorgeschrieben`, `Nein, es kann auch ein Transponder verwendet werden`, `Ja, ein Radarreflektor ist für alle österreichischen Jachten vorgeschrieben`, `Ja, allerdings erst ab einer Länge von über 10 Meter`],
    correct: 0,
    exp: `Radarreflektor ist für FB1-Jachten nicht vorgeschrieben.`,
    ref: `Rechtskunde`
  },
  {
    id: 126, cat: `recht`,
    q: `Ist die KVR auf österreichischen Jachten mitzuführen?`,
    opts: [`Ja, es ist allerdings auch eine Zusammenfassung ausreichend`, `Nein, da diese Bestimmungen ohnehin nicht überall Gültigkeit haben`, `Nein, da diese Regeln lediglich eine Empfehlung darstellen`, `Ja, eine Ausgabe der KVR ist auf österreichischen Jachten mitzuführen`],
    correct: 3,
    exp: `Ja, die KVR ist auf österreichischen Jachten mitzuführen.`,
    ref: `Rechtskunde`
  },
  {
    id: 127, cat: `recht`,
    q: `In welcher Bestimmung ist festgehalten, wie eine Jacht für die betreffenden Fahrbereiche ausgerüstet sein muss?`,
    opts: [`Im Seeschifffahrtsgesetz`, `In der Jachtzulassungsverordnung`, `Im Schifffahrtsgesetz`, `In der Wasserstraßenverkehrsordnung`],
    correct: 1,
    exp: `Jachtausrüstung ist in der Jachtzulassungsverordnung festgelegt.`,
    ref: `Rechtskunde`
  },
  {
    id: 128, cat: `recht`,
    q: `Ist das Einbringen von Motoröl ins Meer laut Marpol gestattet?`,
    opts: [`Ja, allerdings nur mit Geschirrspülmittel oder Ähnlichem vermengt`, `Ja, allerdings nur mit Ölbindemittel oder Ähnlichem vermengt`, `Nein, Motoröl darf nicht in Gewässer eingebracht werden`, `Ja, ab einer Entfernung von mindestens 20 Seemeilen`],
    correct: 2,
    exp: `Nein, Motoröl darf nicht in Gewässer eingebracht werden.`,
    ref: `Umwelt`
  },
  {
    id: 129, cat: `recht`,
    q: `Sie sehen die Abgebildete Beleuchtung. Um welche Fahrzeugart nach KVR handelt es sich dabei?`,
    opts: [`Ein schleppendes Fahrzeug`, `Ein Maschinenfahrzeug mit einer Länge von über 50 Meter`, `Ein Segelfahrzeug mit über 50 Meter Länge`, `Ein manövrierunfähiges Fahrzeug`],
    correct: 1,
    exp: `Zwei weiße Toplichter = Maschinenfahrzeug über 50m Länge.`,
    ref: `KVR`
  },
  {
    id: 130, cat: `recht`,
    q: `Müssen im Mittelmeer neue Jachten mit einem Fäkalientank ausgestattet sein?`,
    opts: [`Nein, da Fäkalien biologisch abbaubar sind, sind Fäkalientanks nicht vorgeschrieben`, `Ja, in marine sensiblen Zonen, wie zB dem Mittelmeer, müssen alle Schiffe, die mit einer Toilette ausgestattet sind, mit Fäkalientanks ausgerüstet sein`, `Ja, alle Schiffe müssen mit mindestens zwei Fäkalientanks ausgerüstet sein`, `Die Ausrüstungspflicht mit Fäkalientanks ist Sache nationaler Gesetzgebung und unterscheidet sich daher von Staat zu Staat`],
    correct: 1,
    exp: `Ja, im Mittelmeer (sensible Zone) mit Toilette = Fäkalientank Pflicht.`,
    ref: `Umwelt`
  },
  {
    id: 131, cat: `wetter`,
    q: `Welche Wolkenart ist hier abgebildet?`,
    opts: [`Cumulus Nimbus`, `Alto Cumulus`, `Cumulus Stratus`, `Cirrostratus`],
    correct: 3,
    exp: `Cirrostratus - dünne, schleierartige Eiswolken in großer Höhe.`,
    ref: `Wetterkunde`
  },
  {
    id: 132, cat: `wetter`,
    q: `Wie kann die Windgeschwindigkeit in Meter/Sekunde ungefähr in Knoten umgerechnet werden?`,
    opts: [`Meter pro Sekunde dividiert durch 2`, `Meter pro Sekunde dividiert durch 1,5`, `Meter pro Sekunde multipliziert mit 0,5`, `Meter pro Sekunde multipliziert mit 2`],
    correct: 3,
    exp: `m/s in Knoten: ungefähr × 2.`,
    ref: `Wetterkunde`
  },
  {
    id: 133, cat: `wetter`,
    q: `Mit welchem Wind rechnen Sie in der mittleren Adria, wenn Sie die abgebildete Wetterkarte sehen?`,
    opts: [`Mit Scirocco`, `Mit Bora`, `Mit Maestral`, `Mit Lebic`],
    correct: 1,
    exp: `Typische Wetterlage für Bora - Hochdruck Balkan, Tief Adria.`,
    ref: `Wetterkunde - Adria`
  },
  {
    id: 134, cat: `wetter`,
    q: `Werden Wettermeldungen auch über UKW- Seefunk ausgesendet?`,
    opts: [`Wettermeldungen werden auf bestimmten UKW-Kanälen zu bestimmten Zeitenausgesendet`, `Wettermeldungen werden einmal täglich auf dem Kanal 70 gesammelt ausgesendet`, `Wettermeldungen werden einmal täglich auf dem Kanal 16 gesammelt ausgesendet`, `Seitdem das System NavTex verwendet wird, werden keine Wettermeldungen mehr über UKW-Seefunk ausgesendet`],
    correct: 0,
    exp: `Wettermeldungen auf bestimmten UKW-Kanälen zu bestimmten Zeiten.`,
    ref: `Seefunk`
  },
  {
    id: 135, cat: `wetter`,
    q: `Was sind Fallwinde?`,
    opts: [`Fallwinde sind Winde, die an den Rändern warmer Luftmassen entstehen, wenn diese Luftmassen aufsteigen. Die Luft an den Rändern sinkt dabei scheinbar ab`, `Wird eine Luftmasse zum Überströmen eines Gebirges gezwungen, so treten in der Regel auf der Leeseite des Gebirges Fallwinde auf`, `Fallwinde sind Winde, die entstehen, wenn kalte Luftmassen absinken (Thermik)`, `Fallwinde entstehen bei starkem Niederschlag, wenn dabei Luftmassen scheinbar nach unten gedrückt werden`],
    correct: 1,
    exp: `Fallwinde: Leeseite eines Gebirges - Luftmassen strömen überwiegend hinab.`,
    ref: `Wetterkunde`
  },
  {
    id: 136, cat: `wetter`,
    q: `Welche Wetterbedingungen herrschen in den Rossbreiten?`,
    opts: [`Stabiles Hochdruckgebiet, ständiger Ost- bis Nordostwind`, `Ausgleichszone zwischen Äquator und Passatzone. Ständiger Ost- bis Nordostwind`, `Stabiles Tiefdruckgebiet, ständiger Niederschlag, wenig bis gar keine Luftbewegung`, `Stabiles Hochdruckgebiet, wenig bis gar keine Luftbewegung`],
    correct: 3,
    exp: `Rossbreiten: stabiles Hochdruckgebiet, wenig Luftbewegung.`,
    ref: `Wetterkunde`
  },
  {
    id: 137, cat: `wetter`,
    q: `Über welche Medien können Sie Grib files empfangen?`,
    opts: [`Über das Internet`, `Über AIS`, `Über UKW-Funk`, `Über NavTex`],
    correct: 0,
    exp: `Grib files werden über das Internet empfangen.`,
    ref: `Wetterkunde`
  },
  {
    id: 138, cat: `wetter`,
    q: `Wie heißt das Seegebiet Mittelmeer für Navtex Meldungen?`,
    opts: [`NavAera 3`, `NavArea Gibraltar`, `NavArea 1`, `NavArea Mediteran`],
    correct: 0,
    exp: `Mittelmeer = NavArea 3.`,
    ref: `Seefunk`
  },
  {
    id: 139, cat: `wetter`,
    q: `Was bedeutet die Abkürzung MSI?`,
    opts: [`Maritime Satellite Information`, `Mobile Safety Identification`, `Maritime Safety Information`, `Mobile Service Identification`],
    correct: 2,
    exp: `MSI = Maritime Safety Information.`,
    ref: `Seefunk`
  },
  {
    id: 140, cat: `wetter`,
    q: `An welchem Wolkenbild kann unter anderem eine Bora erkannt werden?`,
    opts: [`An der typischen Borawalze über dem Velebit`, `An den typischen hakenförmigen Cirruswolken in großer Höhe`, `Bei Bora ist ein vollkommen klarer Himmel typisch`, `An den von Westen her aufziehenden Gewitterwolken`],
    correct: 0,
    exp: `Bora erkennt man an der typischen Borawalze über dem Velebit.`,
    ref: `Wetterkunde - Adria`
  },
  {
    id: 141, cat: `wetter`,
    q: `Wie hängt die Luftfeuchtigkeit mit der Lufttemperatur zusammen?`,
    opts: [`Durch Erwärmen von Luftmassen können diese mehr Feuchtigkeit lösen, die relative Luftfeuchtigkeit sinkt`, `Durch Abkühlen von Luftmassen können diese weniger Feuchtigkeit lösen, die relative Luftfeuchtigkeit sinkt`, `Durch Erwärmen von Luftmassen können diese mehr Feuchtigkeit lösen, die relative Luftfeuchtigkeit steigt`, `Durch Abkühlen von Luftmassen können diese weniger Feuchtigkeit lösen, die relative Luftfeuchtigkeit steigt`],
    correct: 0,
    exp: `Warme Luft kann mehr Feuchtigkeit aufnehmen - relative Feuchte sinkt.`,
    ref: `Wetterkunde`
  },
  {
    id: 142, cat: `wetter`,
    q: `Ist die Richtung des Windes unmittelbar an der Erdoberfläche die selbe wie in 10 Meter Höhe?`,
    opts: [`Es gibt zwar einen Unterschied, dieser ist aber nicht messbar`, `Nein, aufgrund der Reibung an der Erdoberfläche wird der Wind aufgrund der Corioliskraft stärker abgelenkt`, `Nein, die Windrichtung ist bis etwa 1000 Meter Höhe konstant`, `Nein, aufgrund der Reibung an der Erdoberfläche wird der Wind aufgrund der Corioliskraft schwächer abgelenkt`],
    correct: 1,
    exp: `An der Erdoberfläche Wind durch Reibung stärker abgelenkt (Coriolis).`,
    ref: `Wetterkunde`
  },
  {
    id: 143, cat: `wetter`,
    q: `Wie weht der Wind auf der Nordhalbkugel ins Tief hinein?`,
    opts: [`Gegen den Uhrzeigersinn nahezu Isobarenparallel`, `Ungefähr im rechten Winkel zu den Isobaren`, `Das ist nicht vorhersehbar`, `Mit dem Uhrzeigersinn nahezu Isobarenparallel`],
    correct: 0,
    exp: `Nordhalbkugel: Wind weht gegen den Uhrzeigersinn ins Tief hinein.`,
    ref: `Wetterkunde`
  },
  {
    id: 144, cat: `wetter`,
    q: `Wie hängt der Luftdruck mit der Temperatur zusammen?`,
    opts: [`Warme Luft steigt auf, der Luftdruck fällt. Kalte Luft sinkt ab, der Luftdruck steigt`, `Der Luftdruck hängt nicht mit der Temperatur zusammen`, `Kalte Luft wird von warmen Luftmassen nach oben gedrückt, es entsteht tiefer Luftdruck`, `Warme Luft wird von kalten Luftmassen nach unten gedrückt, es entsteht hoher Luftdruck`],
    correct: 0,
    exp: `Warme Luft steigt (Luftdruck fällt), kalte Luft sinkt (Luftdruck steigt).`,
    ref: `Wetterkunde`
  },
  {
    id: 145, cat: `wetter`,
    q: `Sie sehen eine turmhohe, ambossförmige und dunkle Wolke. Was vermuten Sie?`,
    opts: [`Diese Wolkenerscheinung hat keine Bedeutung`, `Eine Warmfront kündigt sich an`, `Es kann sich um eine Gewitterwolke handeln`, `Eine Okklusionsfront kündigt sich an`],
    correct: 2,
    exp: `Turmhohe, ambossförmige dunkle Wolke = Gewitterwolke (Cumulonimbus).`,
    ref: `Wetterkunde`
  },
  {
    id: 146, cat: `wetter`,
    q: `Welche Faktoren beeinflussen die Wellenhöhe?`,
    opts: [`Die Windstärke und die Windrichtung`, `Die Wassertiefe und der sogenannte Fetch`, `Die Wassertiefe und der Tidenhub`, `Die Windstärke und der sogenannte Fetch`],
    correct: 3,
    exp: `Wellenhöhe hängt von Windstärke und Fetch (Anlaufstrecke) ab.`,
    ref: `Wetterkunde`
  },
  {
    id: 147, cat: `wetter`,
    q: `Was ist das Azorenhoch?`,
    opts: [`Ein stabiles Hochdruckgebiet etwa über den Azoren, das hauptsächlich in den Wintermonaten Schönwetter in Mitteleuropa bewirkt`, `Ein stabiles Hochdruckgebiet etwa über den Azoren, das hauptsächlich in den Sommermonaten Schönwetter in Mitteleuropa bewirkt`, `Ein stabiles Hochdruckgebiet etwa über den Azoren, das hauptsächlich in den Sommermonaten Schlechtwetter in Mitteleuropa bewirkt`, `Ein stabiles Hochdruckgebiet etwa über den Azoren, das hauptsächlich in den Wintermonaten Schlechtwetter in Mitteleuropa bewirkt`],
    correct: 1,
    exp: `Azorenhoch = stabiles Hochdruckgebiet, Sommer-Schönwetter in Mitteleuropa.`,
    ref: `Wetterkunde`
  },
  {
    id: 148, cat: `wetter`,
    q: `Wie hängt die Temperatur mit der Luftfeuchtigkeit zusammen?`,
    opts: [`Feuchte Luft ist immer wärmer als trockene Luft`, `Kalte Luft kann mehr Feuchtigkeit aufnehmen als warme Luft`, `Die Luftfeuchtigkeit hängt nicht mit der Temperatur zusammen`, `Warme Luft kann mehr Feuchtigkeit aufnehmen als kalte Luft`],
    correct: 3,
    exp: `Warme Luft kann mehr Feuchtigkeit aufnehmen als kalte.`,
    ref: `Wetterkunde`
  },
  {
    id: 149, cat: `wetter`,
    q: `Zu welcher Jahreszeit ist mit einem Azorenhoch zu rechnen?`,
    opts: [`Im Winterhalbjahr`, `Im Sommerhalbjahr`, `Lediglich um den Jahreswechsel, Dezember und Jänner`, `Lediglich im Hochsommer, Juli und August`],
    correct: 1,
    exp: `Azorenhoch im Sommerhalbjahr am stärksten.`,
    ref: `Wetterkunde`
  },
  {
    id: 150, cat: `wetter`,
    q: `Was ist die typische Windrichtung bei Bora?`,
    opts: [`Ost bis Nordost`, `Süd bis Südwest`, `Süd bis Südost`, `Nord bis Nordwest`],
    correct: 0,
    exp: `Bora = typisch Ost bis Nordost.`,
    ref: `Wetterkunde - Adria`
  },
  {
    id: 151, cat: `wetter`,
    q: `Was wird mit Dünung bezeichnet?`,
    opts: [`Eine aus einem lokalen nahen Windsystem entstandene Welle`, `Eine den Windwellen entgegenstehende Welle`, `Eine Welle, die auf flaches Wasser trifft`, `Eine aus einem entfernten Windsystem langsam ablaufende Welle`],
    correct: 3,
    exp: `Dünung = Welle aus entferntem Windsystem, läuft langsam ab.`,
    ref: `Wetterkunde`
  },
  {
    id: 152, cat: `wetter`,
    q: `Welcher Wellenhöhe nach der Petersen-Skala entspricht leicht bewegte See?`,
    opts: [`Leicht bewegte See entspricht der Stärke 1`, `Leicht bewegte See entspricht der Stärke 6`, `Leicht bewegte See entspricht der Stärke 3`, `Leicht bewegte See entspricht der Stärke 10`],
    correct: 2,
    exp: `Leicht bewegte See = Petersen-Stärke 3.`,
    ref: `Wetterkunde - Seegang`
  },
  {
    id: 153, cat: `wetter`,
    q: `Kann aus einer Wetterkarte die Windrichtung entnommen werden?`,
    opts: [`Ja, da der Wind auf der Nordhalbkugel etwa Isobarenparallel nach links drehend aus dem Hoch hinaus und nach rechts drehend ins Tief hinein weht`, `Ja, da der Wind auf der Südhalbkugel etwa Isobarenparallel nach rechts drehend aus dem Hoch hinaus und nach links drehend ins Tief hinein weht`, `Ja, da der Wind auf der Nordhalbkugel etwa Isobarenparallel nach rechts drehend aus dem Hoch hinaus und nach links drehend ins Tief hinein weht`, `Nein, aus der Wetterkarte kann die Windrichtung nicht bestimmt werden`],
    correct: 2,
    exp: `Nordhalbkugel: rechts aus Hoch, links ins Tief (Buys-Ballot).`,
    ref: `Wetterkunde`
  },
  {
    id: 154, cat: `wetter`,
    q: `In welche Richtung ziehen Tiefdruckgebiete in der Westwindzone in der Regel?`,
    opts: [`Von etwa Süd nach etwa Nord`, `Von etwa West nach etwa Ost`, `Von etwa Nord nach etwa Süd`, `Von etwa Ost nach etwa West`],
    correct: 1,
    exp: `Tiefs in der Westwindzone ziehen von West nach Ost.`,
    ref: `Wetterkunde`
  },
  {
    id: 155, cat: `wetter`,
    q: `Was bedeuten kleine Abstände von Isobaren in Wetterkarten?`,
    opts: [`Der Isobarenabstand in einer Wetterkarte sagt nichts besonderes aus`, `Leichte Winde sind zu erwarten`, `Gefahr von Wärmegewittern`, `Starkwind oder Sturmgefahr`],
    correct: 3,
    exp: `Enge Isobaren = starker Wind / Sturmgefahr.`,
    ref: `Wetterkunde`
  },
  {
    id: 156, cat: `wetter`,
    q: `Was ist ein Trog?`,
    opts: [`Eine spezielle Isobarenform in Hochdruckgebieten, die auf perfektes Segelwetter mit leichten Winden schließen lässt`, `Eine spezielle Isobarenform in Tiefdruckgebieten, die auf starke Stürme schließen lässt`, `Eine spezielle Isobarenform in Tiefdruckgebieten, die auf perfektes Segelwetter mit leichten Winden schließen lässt`, `Eine spezielle Isobarenform in Hochdruckgebieten, die auf starke Stürme schließen lässt`],
    correct: 1,
    exp: `Trog = Isobarenform in Tiefdruckgebieten, deutet auf Stürme.`,
    ref: `Wetterkunde`
  },
  {
    id: 157, cat: `wetter`,
    q: `Was ist der Gradient in der Meteorologie?`,
    opts: [`Der Luftdruckunterschied innerhalb einer Distanz von 60 Seemeilen`, `Der Luftdruckunterschied zwischen einem Tiefdruckzentrum und einem Hochdruckzentrum`, `Der Luftdruckunterschied auf einer Distanz von 200 Seemeilen`, `Der Luftdruckunterschied auf einer Distanz von einem Längengrad`],
    correct: 0,
    exp: `Gradient = Luftdruckunterschied innerhalb von 60 Seemeilen.`,
    ref: `Wetterkunde`
  },
  {
    id: 158, cat: `wetter`,
    q: `Mit welcher Windrichtung rechnen Sie, wenn Sie auf einer Wetterkarte das abgebildete Symbol sehen?`,
    opts: [`Mit Wind in Richtung 255°`, `Mit Wind aus Richtung 255°`, `Mit Nordwestwind`, `Mit Südostwind`],
    correct: 3,
    exp: `Windfahne mit Federn nach 255° = Wind aus Süd-Südost (halbkreis-Darstellung).`,
    ref: `Wetterkunde`
  },
  {
    id: 159, cat: `wetter`,
    q: `Was passiert, wenn die Wassertiefe geringer wird als die halbe Wellenlänge?`,
    opts: [`Nichts besonderes`, `Durch Überlagerung mehrerer Wellenkämme kann Kreuzsee entstehen`, `Aus einer vertikalen Auf- und Abbewegung des Wassers wird eine Orbitalbewegung des Wellenkammes, die Welle bricht`, `Durch die geringere Wassertiefe wird die Wellenlänge verkürzt`],
    correct: 2,
    exp: `Wassertiefe < halbe Wellenlänge: Orbitalbewegung, Welle bricht.`,
    ref: `Wetterkunde`
  },
  {
    id: 160, cat: `wetter`,
    q: `Wie entsteht Seewind?`,
    opts: [`Durch Sonneneinstrahlung erwärmt sich die Luft über dem Land schneller als über dem Wasser und steigt auf. Luft von der See strömt aufs Land nach`, `Durch Sonneneinstrahlung erwärmt sich die Luft über dem Land schneller als über dem Wasser und steigt auf. Luft vom Land strömt auf die See nach`, `Durch Sonneneinstrahlung erwärmt sich die Luft über der See schneller als über dem Land und steigt auf. Luft von der See strömt aufs Land nach`, `Durch Sonneneinstrahlung erwärmt sich die Luft über der See schneller als über dem Land und steigt auf. Luft vom Land strömt auf die See nach`],
    correct: 0,
    exp: `Seewind: Land erwärmt sich schneller, Luft steigt auf, von See strömt nach.`,
    ref: `Wetterkunde`
  },
  {
    id: 161, cat: `wetter`,
    q: `Welchen der abgebildeten Schutzhäfen würden Sie bei angegebener Windrichtung anlaufen?`,
    opts: [`Hafen D`, `Hafen C`, `Hafen A`, `Hafen B`],
    correct: 2,
    exp: `Hafen A - einziger, der leeseitig zur Windrichtung geschützt ist.`,
    ref: `Wetterkunde`
  },
  {
    id: 162, cat: `wetter`,
    q: `Wie weht der Wind auf der Nordhalbkugel aus dem Hoch heraus?`,
    opts: [`Mit dem Uhrzeigersinn nach rechts`, `Gegen den Uhrzeigersinn nach links`, `Immer strahlenförmig vom Luftdruckmaximum nach außen`, `Nicht vorhersehbar`],
    correct: 0,
    exp: `Nordhalbkugel: aus Hoch im Uhrzeigersinn nach rechts heraus.`,
    ref: `Wetterkunde`
  },
  {
    id: 163, cat: `wetter`,
    q: `Mit welchem Messinstrument wird die Luftfeuchtigkeit gemessen?`,
    opts: [`Mit einem Barometer`, `Mit einem Thermometer`, `Mit einem Anemometer`, `Mit einem Hygrometer`],
    correct: 3,
    exp: `Luftfeuchtigkeit wird mit dem Hygrometer gemessen.`,
    ref: `Wetterkunde`
  },
  {
    id: 164, cat: `wetter`,
    q: `Welche Eigenschaften haben Luftmassen in einem Hochdruckgebiet?`,
    opts: [`Sie sind kalt und feucht`, `Sie sind warm und trocken`, `Sie sind warm und feucht`, `Sie sind kalt und trocken`],
    correct: 3,
    exp: `Hochdruck = kalte, trockene Luftmassen, Luftdruck steigt.`,
    ref: `Wetterkunde`
  },
  {
    id: 165, cat: `wetter`,
    q: `Was ist eine Warmfront?`,
    opts: [`Die Wettererscheinung in einem kontinentalen Tiefdruckgebiet an der hinteren Seite des Kaltluftsektors in Zugrichtung des Tiefs gesehen`, `Die Wettererscheinung in einem kontinentalen Tiefdruckgebiet an der vorderen Seite des Warmluftsektors in Zugrichtung des Tiefs gesehen`, `Die Wettererscheinung in einem kontinentalen Hochdruckdruckgebiet an der vorderen Seite des Warmluftsektors in Zugrichtung des Hochs gesehen`, `Die Wettererscheinung in einem kontinentalen Hochdruckdruckgebiet an der hinteren Seite des Warmluftsektors in Zugrichtung des Hochs gesehen`],
    correct: 1,
    exp: `Warmfront = an vorderer Seite des Warmluftsektors im Tief.`,
    ref: `Wetterkunde`
  },
  {
    id: 166, cat: `wetter`,
    q: `In welchen Sprachen werden NavTex Meldungen ausgesendet?`,
    opts: [`Auf allen NavTex Frequenzen in Englisch`, `Auf der Frequenz 518 kHz in Englisch`, `Auf der Frequenz 480 kHz in Englisch`, `Auf der Frequenz 518 kHz in Landessprache`],
    correct: 1,
    exp: `NavTex: 518 kHz auf Englisch, weltweit.`,
    ref: `Seefunk`
  },
  {
    id: 167, cat: `wetter`,
    q: `Können Gezeitenströmungen den Seegang beeinflussen?`,
    opts: [`Gezeitenströmungen haben keinen Einfluss auf den Seegang`, `Gezeitenströmungen schwächen den Seegang immer ab`, `Gezeitenströmungen können den Seegang sowohl abschwächen als auch verstärken`, `Gezeitenströmungen verstärken immer den Seegang`],
    correct: 2,
    exp: `Gezeitenströmungen können Seegang abschwächen oder verstärken.`,
    ref: `Wetterkunde/Gezeiten`
  },
  {
    id: 168, cat: `wetter`,
    q: `Woher können Sie Wetterberichte beziehen?`,
    opts: [`Aus dem Internet, Rundfunk, Tageszeitungen`, `Mithilfe von AIS`, `Von Polizeidienststellen`, `Wetterberichte können auch von Sonderdiensten des GPS (Differnzielles GPS) empfangen werden`],
    correct: 0,
    exp: `Wetterberichte aus Internet, Rundfunk, Tageszeitungen.`,
    ref: `Wetterkunde`
  },
  {
    id: 169, cat: `wetter`,
    q: `Werden Wettermeldungen auch über Satellit ausgesendet?`,
    opts: [`Seewetterberichte werden auch über Fernsehsatelliten übertragen und können von geeigneten Empfangsanlagen empfangen werden`, `Wettermeldungen werden über Satelliten der Firma Iridium standardmäßig ausgesendet und können von Satellitenhandys empfangen werden`, `Seewetterberichte werden nicht über Satellit ausgestrahlt`, `Im Zuge des Maritime Safety Information (MSI) Systems werden Wettermeldungen über INMARSAT-Satelliten ausgesendet`],
    correct: 3,
    exp: `MSI-System sendet Wettermeldungen über INMARSAT-Satelliten.`,
    ref: `Seefunk`
  },
  {
    id: 170, cat: `wetter`,
    q: `Der Luftdruck fällt mit mehr als 1 hPa pro Stunde. Was könnte das bedeuten?`,
    opts: [`Das ist ein normaler Luftdruckverlauf unter Tags`, `Es besteht Sturmgefahr`, `Der bestehende starke Wind flaut langsam ab`, `Es klart nach längerem Schlechtwetter auf`],
    correct: 1,
    exp: `Luftdruckabfall > 1 hPa/h = Sturmgefahr.`,
    ref: `Wetterkunde`
  },
  {
    id: 171, cat: `wetter`,
    q: `Mit welcher Abkürzung werden in britischen Wetterkarten Tiefdruckgebiete bezeichnet?`,
    opts: [`Mit dem lateinischen Buchstaben L`, `Mit dem lateinischen Buchstaben H`, `Mit dem lateinischen Buchstaben C`, `Mit dem griechischen Buchstaben Omega`],
    correct: 0,
    exp: `Britische Karten: L (low) für Tiefdruck.`,
    ref: `Wetterkunde`
  },
  {
    id: 172, cat: `wetter`,
    q: `Was ist Grundsee?`,
    opts: [`Als Grundsee werden Wasserwellen bezeichnet, die im flacheren Wasser steiler und damit höher werden, ehe sie zum Brecher werden`, `Als Grundsee werden Wellen bezeichnet, die nur in Grundnähe bestehen`, `Als Grundsee werden Wellen bezeichnet, deren Höhe größer ist als die Wassertiefe`, `Als Grundsee werden Wellen bezeichnet, deren Auswirkungen bis zum Grund reichen`],
    correct: 0,
    exp: `Grundsee: Wellen werden im flachen Wasser steiler und brechen.`,
    ref: `Wetterkunde`
  },
  {
    id: 173, cat: `wetter`,
    q: `Was ist ein Landwind?`,
    opts: [`Wind, der aufgrund eines über dem Land stehenden Tiefs entsteht`, `Wind, der aufgrund eines Kap- oder Düseneffektes aufs Land gelenkt wird`, `Wind, der vom Land her weht`, `Wind, der aufs Land weht`],
    correct: 2,
    exp: `Landwind = Wind, der vom Land her weht.`,
    ref: `Wetterkunde`
  },
  {
    id: 174, cat: `wetter`,
    q: `Wie wird die Windrichtung in Wetterberichten angegeben?`,
    opts: [`Aus der Himmelsrichtung, aus der der Wind kommt`, `In Zugrichtung der Wolken`, `In die Himmelsrichtung, in die der Wind weht`, `Nach der Rotation des Windes, rechtsdrehend oder linksdrehend`],
    correct: 0,
    exp: `Wind wird nach Himmelsrichtung angegeben, aus der er kommt.`,
    ref: `Wetterkunde`
  },
  {
    id: 175, cat: `wetter`,
    q: `Welche Wettererscheinung tritt beim Durchzug einer Warmfront auf?`,
    opts: [`Eine dichte Wolkenfront aus etwa westlicher Richtung aufziehend. Starker Luftdruckabfall. Starker Niederschlag`, `Plötzlich auftretende Gewitterwolken über den gesamten Horizont verteilt. Starke, böige Winde, plötzliche starke Niederschläge`, `Zu Beginn Cirruswolken in größer Höhe. Die Bewölkung nimmt langsam zu und wird immer tiefer. Schließlich ausgedehnte Regenfälle`, `Lufttemperatur sinkt schlagartig ab, ausgedehnte Bewölkung aus östlicher Richtung. Schließlich ausgedehnte Niederschläge`],
    correct: 2,
    exp: `Warmfront: Cirruswolken in großer Höhe, dann tiefer, schließlich Regen.`,
    ref: `Wetterkunde`
  },
  {
    id: 176, cat: `wetter`,
    q: `Welche Windrichtung folgt in der Adria typischerweise nach Scirocco?`,
    opts: [`Nach einem Scirocco folgt üblicherweise Maestral, Nord bis Nordwest`, `Nach einem Scirocco folgt üblicherweise Bora, Ost bis Nordost`, `Nach einem Scirocco folgt üblicherweise Maestral, West bis Südwest`, `Nach einem Scirocco folgt üblicherweise Bora, Nord bis Nordwest`],
    correct: 1,
    exp: `Nach Scirocco folgt typischerweise Bora aus Ost-Nordost.`,
    ref: `Wetterkunde - Adria`
  },
  {
    id: 177, cat: `wetter`,
    q: `Was bewirkt der Düseneffekt?`,
    opts: [`Durch eine Verengung, etwa aufgrund zweier Kaps, wird die Windrichtung und Windstärke verändert`, `Durch eine Verengung, etwa aufgrund zweier Kaps, wird die Windrichtung verändert. Die Windstärke bleibt nahezu unverändert`, `Durch eine Verengung, etwa aufgrund zweier Kaps, wird die Windstärke verändert. Die Windrichtung bleibt nahezu unverändert`, `Durch eine Verengung, etwa aufgrund zweier Kaps, wird der Luftdruck verändert. Die Windstärke und Windrichtung bleiben nahezu unverändert`],
    correct: 0,
    exp: `Düseneffekt: Verengung ändert Windrichtung und Windstärke.`,
    ref: `Wetterkunde`
  },
  {
    id: 178, cat: `wetter`,
    q: `Ab welcher Windgeschwindigkeit wird üblicherweise eine Sturmwarnung ausgeben?`,
    opts: [`Üblicherweise ab 50 Knoten`, `Üblicherweise ab 10 Beaufort`, `Üblicherweise ab 30 Knoten`, `Üblicherweise ab 20 Knoten`],
    correct: 2,
    exp: `Sturmwarnung üblicherweise ab 30 Knoten.`,
    ref: `Wetterkunde`
  },
  {
    id: 179, cat: `wetter`,
    q: `Welche Eigenschaft hat in der Regel ein Hochdruckgebiet?`,
    opts: [`Warme, feuchte Luftmassen, der Luftdruck steigt an`, `Kalte, trockene Luftmassen, der Luftdruck steigt an`, `Kalte, feuchte Luftmassen, der Luftdruck steigt an`, `Warme, trockene Luftmassen, der Luftdruck steigt an`],
    correct: 1,
    exp: `Hochdruckgebiet: kalte, trockene Luft, steigender Luftdruck.`,
    ref: `Wetterkunde`
  },
  {
    id: 180, cat: `wetter`,
    q: `Welche Parameter beeinflussen die Entstehung von Nebel?`,
    opts: [`Luftfeuchtigkeit und Lufttemperatur`, `Luftdruck und Lufttemperatur`, `Luftdruck und Luftfeuchtigkeit`, `Luftdruck und Windgeschwindigkeit`],
    correct: 0,
    exp: `Nebel: Luftfeuchtigkeit + Lufttemperatur.`,
    ref: `Wetterkunde`
  },
  {
    id: 181, cat: `wetter`,
    q: `Was verursacht das Wetter auf der Erde?`,
    opts: [`Obwohl die Oberflächenbeschaffenheit der Erde unterschiedlich ist, erwärmt sich die Oberfläche fast gleich. Dadurch entstehen unterschiedliche Luftdruckzonen`, `Durch die Rotation der Erde entstehen unterschiedliche Luftdruckzonen`, `Unterschiedliche Erwärmung der Erdoberfläche durch die Sonne aufgrund unterschiedlicher Oberflächenbeschaffenheit`, `Unterschiedliches Verhalten auf die Gravitation des Mondes aufgrund unterschiedlicher Oberflächenbeschaffenheit`],
    correct: 2,
    exp: `Wetter durch unterschiedliche Erwärmung der Erdoberfläche.`,
    ref: `Wetterkunde`
  },
  {
    id: 182, cat: `wetter`,
    q: `In welcher Atmosphärenschicht spielt sich das Wetter ab?`,
    opts: [`In der Stratossphäre`, `In der Ionosphäre`, `In der Troposphäre`, `In der Tropopause`],
    correct: 2,
    exp: `Wetter spielt sich in der Troposphäre ab.`,
    ref: `Wetterkunde`
  },
  {
    id: 183, cat: `wetter`,
    q: `Wie wird in der Meteorologie die Anlaufstrecke des Windes für die Wellenbildung bezeichnet?`,
    opts: [`Als Ablaufraum`, `Als Anlaufraum`, `Als Fetch`, `Als Seehergang`],
    correct: 2,
    exp: `Anlaufstrecke = Fetch.`,
    ref: `Wetterkunde`
  },
  {
    id: 184, cat: `wetter`,
    q: `Mit wieviel Beaufort rechnen Sie, wenn der Wetterbericht von einem Sturm spricht?`,
    opts: [`Mit 9 Beaufort`, `Mit 6 Beaufort`, `Mit 3 Beaufort`, `Mit 12 Beaufort`],
    correct: 0,
    exp: `Sturm = 9 Beaufort.`,
    ref: `Beaufort-Skala`
  },
  {
    id: 185, cat: `wetter`,
    q: `Welche Wolkenbildung kündigt typischer Weise eine Kaltfront an?`,
    opts: [`Bei sonst nahezu wolkenlosem Himmel baut sich über einer bestimmten Stelle eine hohe, dichte Gewitterwolke auf`, `Schneller Aufzug von Cirrusbewölkung aus östlicher Richtung, die immer dichter und höher wird`, `Langsamer Aufzug von Cirrusbewölkung in großer Höhe, die immer dichter und niedriger wird`, `Große Gewitterbewölkung häufig aus westlicher bis nordwestlicher Richtung, die meist den gesamten westlichen Horizont einnimmt`],
    correct: 3,
    exp: `Kaltfront: Gewitterwolken aus West-NW, füllt Westhorizont.`,
    ref: `Wetterkunde`
  },
  {
    id: 186, cat: `wetter`,
    q: `Welche Gefahren drohen bei einem Gewitter?`,
    opts: [`Starker böiger Wind, keine Blitzschlaggefahr, da diese immer ins Wasser, nie in den Mast einschlagen`, `Starker, böiger Wind oder sogar Sturm, BLitzschlaggefahr`, `Trotz starker Niederschläge wenig bis gar kein Wind, allerdings hohe Blitzschlaggefahr`, `Von einem Gewitter geht für eine moderne Jacht keine wesentliche Gefahr aus`],
    correct: 1,
    exp: `Gewitter: starker, böiger Wind oder Sturm, Blitzschlaggefahr.`,
    ref: `Wetterkunde`
  },
  {
    id: 187, cat: `wetter`,
    q: `Wie kann man unter anderem das Alter einer Zyklone in der Wetterkarte abschätzen?`,
    opts: [`Je älter das Tief ist, desto schneller wird seine Zuggeschwindigkeit`, `Das Alter einer Zyklone kann auf einer Wetterkarte nicht abgeschätzt werden`, `Je älter das Tief ist, desto weiter hat die Kaltfront die Warmfront eingeholt und es entsteht eine ausgeprägte Okklusionsfront`, `Je älter das Tief ist, desto weiter entfernt sich die Warmfront von der Kaltfront, eine eventuell bestehende Okklusionsfront löst sich auf`],
    correct: 2,
    exp: `Altes Tief: Kaltfront hat Warmfront eingeholt, Okklusionsfront.`,
    ref: `Wetterkunde`
  },
  {
    id: 188, cat: `wetter`,
    q: `Wann ist die Gezeitenströmung am größten?`,
    opts: [`Genau zum Zeitpunkt des Niedrigwassers`, `Gezeitenströmungen sind zu jeder Zeit etwa konstant`, `Genau in der Mitte zwischen Hoch und Niedrigwasser`, `Genau zum Zeitpunkt des Hochwassers`],
    correct: 2,
    exp: `Gezeitenströmung: am größten in der Mitte zwischen Hoch- und Niedrigwasser.`,
    ref: `Gezeiten`
  },
  {
    id: 189, cat: `wetter`,
    q: `Sind die Auswirkungen von Gezeiten weltweit gleich?`,
    opts: [`Ja, die Auswirkungen der Gezeiten werden nur durch die Gravitation des Mondes beeinflusst und sind damit überall auf der Erde gleich`, `Ja, die Auswirkungen der Gezeiten sind in unterschiedlichen Gebieten nur unwesentlich verschieden`, `Nein, aufgrund topographischer Eigenschaften können sich die Auswirkungen der Gezeiten in unterschiedlichen Regionen stark unterscheiden`, `Nein, aufgrund meteorologischer Einflüsse sind die Auswirkungen der Gezeiten in unterschiedlichen Regionen nicht gleich`],
    correct: 2,
    exp: `Gezeiten unterscheiden sich regional aufgrund der Topografie.`,
    ref: `Gezeiten`
  },
  {
    id: 190, cat: `wetter`,
    q: `Sie stehen mit dem Rücken zum Bodenwind. An welcher Seite befindet sich das Tiefdruckzentrum?`,
    opts: [`Von meinem Standort aus gesehen vor mir`, `Von meinem Standort aus gesehen links`, `Von meinem Standort aus gesehen hinter mir`, `Von meinem Standort aus gesehen rechts`],
    correct: 1,
    exp: `Rücken zum Bodenwind: Tiefdruckzentrum links (Nordhalbkugel, Buys-Ballot).`,
    ref: `Wetterkunde`
  },
  {
    id: 191, cat: `sicherheit`,
    q: `Wovon hängt zu einem großen Teil die Überlebensdauer einer über Bord gegangenen Person ab?`,
    opts: [`Von der Wassertemperatur, der Ausrüstung und dem Verhalten der verunglückten Person`, `Ausschließlich von der Wassertemperatur, das Verhalten der verunglückten Person spielt keine Rolle`, `Ausschließlich vom Verhalten der verunglückten Person, die Ausrüstung oder Kleidung spielt keine Rolle`, `Von der Lufttemperatur und ihren Schwimmkenntnissen`],
    correct: 0,
    exp: `Überleben im Wasser: Wassertemperatur, Ausrüstung, Verhalten.`,
    ref: `Sicherheit`
  },
  {
    id: 192, cat: `sicherheit`,
    q: `Was ist lt KVR bei verminderter Sicht zu tun?`,
    opts: [`Anpassen der Fahrtgeschwindigkeit, ein Crewmitglied für den ständigen Ausguck einteilen`, `Wenn die Jacht mit einem Kartenplotter ausgestattet ist, kann ganz normal weiter gefahren werden`, `Den für den Fahrtbereich 1 vorgeschriebenen AIS Empfänger einschalten`, `Das für den Fahrtbereich 1 vorgeschriebene Radargerät einschalten`],
    correct: 0,
    exp: `Verminderte Sicht KVR: Geschwindigkeit anpassen, ständiger Ausguck.`,
    ref: `Sicherheit - KVR`
  },
  {
    id: 193, cat: `sicherheit`,
    q: `Müssen Sie an Bord befindliche Navigationssysteme wie RADAR und GPS auch benutzen?`,
    opts: [`Nur GPS-Kartenplotter müssen zu jeder Zeit genutzt werden, RADAR nur bei eingeschränkter Sicht`, `Ja, allerdings sind Navigationssysteme, die nicht direkt zur Kollisionsvermeidung verwendet werden, nur bei eingeschränkter Sicht zu nutzen`, `Ja, alle an Bord befindlichen Navigationssysteme sind zu jeder Zeit zu nutzen`, `Nein, welche Navigationssysteme genutzt werden entscheidet allein der Schiffsführer`],
    correct: 2,
    exp: `Alle an Bord befindlichen Navigationssysteme sind jederzeit zu nutzen.`,
    ref: `Sicherheit - KVR`
  },
  {
    id: 194, cat: `sicherheit`,
    q: `Welches Ventil sollte immer geschlossen sein, wenn Sie die Gasanlage nicht benutzen?`,
    opts: [`Das Seeventil der Maschine`, `Alle Ventile der Herdplatten`, `Das Absperrventil an der Gasflasche`, `Das Absperrventil am Gasherd`],
    correct: 2,
    exp: `Gasventil an der Gasflasche schließen bei Nichtnutzung.`,
    ref: `Sicherheit`
  },
  {
    id: 195, cat: `sicherheit`,
    q: `Was ist eine Wacheinteilung?`,
    opts: [`Die Einteilung der Crew in einen Zeitplan, damit alle wichtigen Positionen rund um die Uhr besetzt sind`, `Die Einteilung der Crew in einen Backsplan, damit immer genügend Verpflegung an Bord ist`, `Die Einteilung der Crew in einen Zeitplan, damit das Schiff im Hafen nicht unbewacht ist`, `Die Einteilung der Vorräte, damit die diensthabende Crew immer ausreichend versorgt ist`],
    correct: 0,
    exp: `Wacheinteilung = Zeitplan, damit alle Positionen rund um die Uhr besetzt sind.`,
    ref: `Seemannschaft`
  },
  {
    id: 196, cat: `sicherheit`,
    q: `Auf welchem Kanal darf eine Seenotmeldung abgesetzt werden?`,
    opts: [`Nur auf Kanal 16`, `Nur auf Kanal 10`, `Nur auf Kanal 70`, `Auf jedem Kanal`],
    correct: 3,
    exp: `Seenotmeldung darf auf jedem Kanal abgesetzt werden.`,
    ref: `Seefunk`
  },
  {
    id: 197, cat: `sicherheit`,
    q: `Es droht ein Sturm und Sie werden nicht mehr rechtzeitig einen Hafen erreichen. Was tun Sie unter anderem?`,
    opts: [`Sofort Treibanker ausbringen`, `Ohne weitere Maßnahmen wie geplant weiterfahren, Jachten sind dafür gebaut auch bei Sturm problemlos gesteuert werden zu können`, `Alle Luken und Seeventile schließen, Rettungswesten und Lifebelts anlegen`, `Vorbereiten der Rettungsinsel`],
    correct: 2,
    exp: `Luken/Seeventile schließen, Rettungswesten und Lifebelts anlegen.`,
    ref: `Sicherheit`
  },
  {
    id: 198, cat: `sicherheit`,
    q: `Was führen Sie in Hinblick auf die Sicherheit durch, wenn ein neues Crewmitglied an Bord kommt?`,
    opts: [`Einteilung des Crewmitgliedes in den Wachplan`, `Erklärung der Bordtoilette`, `Erklären von Antrieb und Maschine`, `Unter anderem eine Sicherheitseinweisung`],
    correct: 3,
    exp: `Bei neuem Crewmitglied: Sicherheitseinweisung.`,
    ref: `Sicherheit`
  },
  {
    id: 199, cat: `sicherheit`,
    q: `Was bereiten Sie vor, wenn Sie während der Fahrt Schlechtwetter erwarten?`,
    opts: [`Unter anderem Strecktau ausbringen, Lifebelts und Schwimmwesten anlegen`, `Unter anderem Strecktau ausbringen und Seeventile öffnen, damit eindringendes Wasser schneller abfließen kann`, `Unter anderem Strecktau wegen Stolpergefahr abbauen, Lifebelts und Schwimmwesten anlegen`, `Unter anderem Strecktau ausbringen, Lifebelt anlegen und Schwimmweste ablegen, damit diese die Bewegungsfreiheit nicht einschränkt`],
    correct: 0,
    exp: `Bei Schlechtwetter: Strecktau, Lifebelts und Schwimmwesten anlegen.`,
    ref: `Sicherheit`
  },
  {
    id: 200, cat: `sicherheit`,
    q: `Welches Manöver sollte jedes Crewmitglied als Rudergänger geübt haben?`,
    opts: [`Leinen werfen`, `Person über Bord`, `Ablegen unter Maschine`, `Anlegen unter Maschine`],
    correct: 1,
    exp: `Person über Bord - jedes Crewmitglied sollte dieses Manöver üben.`,
    ref: `Sicherheit`
  },
  {
    id: 201, cat: `sicherheit`,
    q: `Ist eine Einrumpf-Jacht unsinkbar?`,
    opts: [`Nur, wenn die Jacht nicht leck schlägt`, `Ja, Einrumpf-Jachten müssen immer unsinkbar ausgeführt sein`, `Nur, wenn die Jacht nicht kentert`, `Nein, Einrumpf-Jachten sind in der Regel nicht unsinkbar`],
    correct: 3,
    exp: `Einrumpf-Jachten sind in der Regel nicht unsinkbar.`,
    ref: `Sicherheit`
  },
  {
    id: 202, cat: `sicherheit`,
    q: `Was ist eine besondere Gefahrenstelle für eine über Bord gegangene Person?`,
    opts: [`Die Ruderanlage`, `Das Bugstrahlruder`, `Der Propeller`, `Der Freibord`],
    correct: 2,
    exp: `Der Propeller ist besondere Gefahrenstelle für PoB.`,
    ref: `Sicherheit`
  },
  {
    id: 203, cat: `sicherheit`,
    q: `Was sollte die Sicherheitseinweisung unbedingt enthalten?`,
    opts: [`Einweisung in die sachgemäße Handhabung der Bordtoilette`, `Einweisung in die sachgemäße Verwendung von Rettungsweste und Sicherheitsleine`, `Einweisung in die sachgemäße Handhabung von Leinen und Fendern`, `Einweisung in die sachgemäße Handhabung von Antrieb und Maschine`],
    correct: 1,
    exp: `Sicherheitseinweisung: Rettungsweste und Sicherheitsleine.`,
    ref: `Sicherheit`
  },
  {
    id: 204, cat: `sicherheit`,
    q: `Was ist eine Notpinne?`,
    opts: [`Eine Notpinne ist ein anderer Ausdruck für die Rollenverteilung in Notfällen an Bord`, `Eine Pinne, mit der ein gebrochenes Ruderblatt ersetzt werden kann`, `Eine Pinne, die auf den Ruderquadranten gesteckt wird und die defekte Steueranlage ersetzt`, `Eine Pinne, mit der Notsignale abgegeben werden können`],
    correct: 2,
    exp: `Notpinne: auf Ruderquadranten gesteckt, ersetzt defekte Steueranlage.`,
    ref: `Sicherheit`
  },
  {
    id: 205, cat: `sicherheit`,
    q: `Wie muss eine Rettungsweste beschaffen sein?`,
    opts: [`Ohnmachtssicher, ausgestattet mit einer Pfeife und einer 20 Meter langen Sicherheitsleine`, `Ohnmachtssicher, ausgestattet mit einem Nachtrettungslicht und einer Pfeife`, `Ohnmachtssicher, ausgestattet mit einer PLB und einer 20 Meter langen Sicherheitsleine`, `Ohnmachtssicher, ausgestattet mit einem Nachtrettungslicht und einer mindestens 20 Meter langen Leine`],
    correct: 1,
    exp: `Rettungsweste: ohnmachtssicher, Nachtrettungslicht, Pfeife.`,
    ref: `Sicherheit`
  },
  {
    id: 206, cat: `sicherheit`,
    q: `Was tun Sie, wenn Sie in der Bilge Ihres Schiffes ungewöhnlich viel Wasser feststellen?`,
    opts: [`Die Frischwasserpumpe auf die Bilge umstellen und alle Wasserhähne öffnen`, `Lenzpumpen einschalten, mit Eimern oder Ähnlichem ausschöpfen`, `Die Lenzventile der Bilge öffnen`, `Vorerst nur mit der Handlenzpumpe lenzen, um Strom zu sparen`],
    correct: 1,
    exp: `Ungewöhnlich viel Wasser: Lenzpumpen ein, mit Eimern ausschöpfen.`,
    ref: `Sicherheit`
  },
  {
    id: 207, cat: `sicherheit`,
    q: `Sind Sie als Schiffsführer zur Hilfeleistung bei einem Personenschaden verpflichtet?`,
    opts: [`Schiffsführer sind zur Hilfeleistung auf See nur verpflichtet, wenn Seenotsignale abgegeben wurden`, `Ja, jeder Schiffsführer ist zur Hilfeleistung auf See verpflichtet`, `Schiffsführer sind zur Hilfeleistung auf See nicht verpflichtet, es gehört aber zur guten Seemannschaft`, `Nein, nur Schiffsführer der Berufsschifffahrt sind zur Hilfeleistung verpflichtet`],
    correct: 1,
    exp: `Jeder Schiffsführer ist zur Hilfeleistung auf See verpflichtet.`,
    ref: `Rechtskunde`
  },
  {
    id: 208, cat: `sicherheit`,
    q: `Wie schleppen Sie ein anderes Schiff im Hafen?`,
    opts: [`Hintereinander mit einer möglichst kurzen Schleppleine`, `Hintereinander mit einer möglichst langen Schleppleine`, `Längsseits nur mit Leinen`, `Längsseits mit Leinen und Springs`],
    correct: 3,
    exp: `Im Hafen schleppt man längsseits mit Leinen und Springs.`,
    ref: `Schleppen`
  },
  {
    id: 209, cat: `sicherheit`,
    q: `Welche Maßnahmen können Sie als Schiffsführer nach einer Kollision auf See veranlassen?`,
    opts: [`Den Unfallgegner verfolgen`, `Hilfsmaßnahmen dürfen nur von der Berufsschifffahrt eingeleitet werden`, `Bergen der/des Verletzten`, `Wenn möglich, die Fahrt wie geplant fortsetzen und im nächsten Hafen den Unfall melden`],
    correct: 2,
    exp: `Nach Kollision: Bergen der/des Verletzten hat Priorität.`,
    ref: `Sicherheit`
  },
  {
    id: 210, cat: `sicherheit`,
    q: `Was ist bei einer Bergung mittels Hubschrauber zu beachten?`,
    opts: [`Anweisungen der Helfer befolgen, Leinen und Drähte, die vom Hubschrauber kommen, an Bord belegen`, `Es braucht kein besonderes Verhalten, die Helfer sind Profis und wissen, was zu tun ist`, `Es muss der Hilfsmannschaft unbedingt genaue Anweisung gegeben werden, was zu tun ist`, `Anweisungen der Helfer befolgen, Heißdraht nicht an Bord belegen`],
    correct: 3,
    exp: `Hubschrauberbergung: Anweisungen befolgen, Heißdraht nicht an Bord belegen.`,
    ref: `Sicherheit`
  },
  {
    id: 211, cat: `sicherheit`,
    q: `Wann liegt ein Seenotfall vor?`,
    opts: [`Immer, wenn fremde Hilfe in Anspruch genommen wird`, `Immer, wenn das Schiff nicht mehr manövrierfähig ist`, `Bei unmittelbar drohender, ernsthafter und ohne fremder Hilfe unabwendbarer Gefahr für das Schiff oder dem Leben der Mannschaft`, `Das Vorliegen eines Seenotfalles ist nicht definiert. Es wird im Nachhinein entschieden, ob tatsächlich ein Seenotfall vorlag`],
    correct: 2,
    exp: `Seenotfall: unmittelbar drohende ernsthafte, ohne fremde Hilfe unabwendbare Gefahr.`,
    ref: `Rechtskunde`
  },
  {
    id: 212, cat: `sicherheit`,
    q: `Was kontrollieren Sie bei der Übernahme einer Rettungsinsel?`,
    opts: [`Die Funktionstüchtigkeit der Rettungsinsel`, `Die Marke der Rettungsinsel`, `Das Überprüfungsdatum`, `Die Ausrüstung der Rettungsinsel`],
    correct: 2,
    exp: `Bei Übernahme der Rettungsinsel: Überprüfungsdatum kontrollieren.`,
    ref: `Sicherheit`
  },
  {
    id: 213, cat: `sicherheit`,
    q: `Wie können Sie ein beschädigtes Seeventil abdichten?`,
    opts: [`Mit einem Leckpfropfen`, `Während der Fahrt mit PU-Schaum`, `Während der Fahrt mit spezieller Abdichtspachtel`, `Das Seeventil einfach schließen`],
    correct: 0,
    exp: `Beschädigtes Seeventil mit Leckpfropfen abdichten.`,
    ref: `Sicherheit`
  },
  {
    id: 214, cat: `sicherheit`,
    q: `Was tun Sie, wenn der Wetterbericht von 35-45 Knoten Wind spricht?`,
    opts: [`Mit ausgebrachtem Treibanker auslaufen`, `Rettungswesten und Lifebelt anlegen und auslaufen`, `Auslaufen. 35 - 45 Knoten Wind stellen für moderne Jachten kein Problem dar`, `Nicht mehr aus dem Hafen auslaufen`],
    correct: 3,
    exp: `35-45 kn Wind: nicht mehr aus dem Hafen auslaufen.`,
    ref: `Sicherheit`
  },
  {
    id: 215, cat: `sicherheit`,
    q: `Welche Bauteile einer Jacht sind bei Grundberührung besonders gefährdet?`,
    opts: [`Propeller, Ruderblatt`, `Trimmklappen, Seeventile`, `Kiel, Echolotgeber`, `Bugstrahlruder, Loggegeber`],
    correct: 0,
    exp: `Grundberührung: Propeller und Ruderblatt besonders gefährdet.`,
    ref: `Sicherheit`
  },
  {
    id: 216, cat: `sicherheit`,
    q: `Der Wetterbericht für Ihr Seegebiet spricht eine Warnung aus: Wind aus NE, 40 bis 50 Knoten, am Abend noch zunehmend. Was machen Sie?`,
    opts: [`Für diesen Tag im Hafen bleiben`, `Da der Wetterbericht sowieso immer übertreibt - auslaufen!`, `Ein Reff einbinden, die Crew richtig einweisen und auslaufen`, `Auslaufen! Endlich ein wenig Action`],
    correct: 0,
    exp: `Wetterwarnung 40-50 kn: im Hafen bleiben.`,
    ref: `Sicherheit`
  },
  {
    id: 217, cat: `sicherheit`,
    q: `Eine Person ist über Bord gegangen. Wie verhalten Sie sich?`,
    opts: [`Ruhe bewahren und mit der Mannschaft genau das PoB-Manöver besprechen`, `Ruhe bewahren, Notruf absetzen und auf Hilfe warten`, `Ruhe bewahren, Crew alarmieren, Rettungsmittel ausbringen, PoB-Manöver einleiten`, `Ruhe bewahren und die Position der über Bord gegangenen Person im nächsten Hafen dem Hafenkapitän melden`],
    correct: 2,
    exp: `PoB: Ruhe bewahren, Crew alarmieren, Rettungsmittel ausbringen, Manöver einleiten.`,
    ref: `Sicherheit`
  },
  {
    id: 218, cat: `sicherheit`,
    q: `Was ist eine EPIRB?`,
    opts: [`Ein modernes Handfunksprechgerät`, `Die angezeigte Abweichung am Kartenplotter vom Soll-Kurs`, `Eine Seenotfunkboje, die ihre Alarmierung über Satellit tätigt`, `Die elektronische Peileinrichtung beim Radar`],
    correct: 2,
    exp: `EPIRB = Seenotfunkboje, Alarmierung über Satellit.`,
    ref: `Seefunk`
  },
  {
    id: 219, cat: `sicherheit`,
    q: `Was ist die sichere Geschwindigkeit im Sinne der KVR?`,
    opts: [`Jedes Fahrzeug muss den Sichtverhältnissen entsprechend eineGeschwindigkeit wählen, dass es rechtzeitig stehen bleiben kann`, `Jedes Fahrzeug muss mit einerGeschwindigkeit fahren, sodass es geeignete und wirksame Maßnahmen treffen kann, um einen Zusammenstoß zu vermeiden`, `Jedes Fahrzeug muss eine Geschwindigkeit wählen, bei der es mit der Küste nicht kollidiert`, `Jedes Fahrzeug muss eine Geschwindigkeit wählen, bei der Kollisionen unwahrscheinlich sind`],
    correct: 1,
    exp: `Sichere Geschwindigkeit KVR: geeignete und wirksame Maßnahmen zur Kollisionsvermeidung möglich.`,
    ref: `KVR`
  },
  {
    id: 220, cat: `sicherheit`,
    q: `Was kontrollieren Sie unter anderem bei der Übernahme von Feuerlöschern?`,
    opts: [`Die Herstellermarke`, `Die Farbe`, `Das Ablaufdatum`, `Das Überprüfungsdatum`],
    correct: 3,
    exp: `Feuerlöscher: Überprüfungsdatum kontrollieren.`,
    ref: `Sicherheit`
  },
  {
    id: 221, cat: `sicherheit`,
    q: `Wie bereiten Sie sich und Ihre Crew auf eine Nachtfahrt vor?`,
    opts: [`Unter anderem der Crew die Lifebelts abnehmen und verwahren, damit im Notfall schneller darauf zugegriffen werden kann`, `Unter anderem Vorbereitung von Speisen, damit die schlafende Mannschaft während der Fahrt nicht durch Küchengeräusche geweckt wird`, `Unter anderem Weisung, die Lifebelts anzulegen, Wacheinteilung der Crew, Planung der Route`, `Unter anderem Öffnen der Seeventile für die Bordtoilette, damit in der Dunkelheit nicht danach gesucht werden muss`],
    correct: 2,
    exp: `Nachtfahrt-Vorbereitung: Lifebelts anlegen, Wacheinteilung, Route planen.`,
    ref: `Sicherheit`
  },
  {
    id: 222, cat: `sicherheit`,
    q: `Wie lautet das Seenotsignal am Seefunk?`,
    opts: [`PAN PAN`, `MAYDAY`, `SECURITE`, `SOS`],
    correct: 1,
    exp: `Seenotsignal am Seefunk = MAYDAY.`,
    ref: `Seefunk`
  },
  {
    id: 223, cat: `sicherheit`,
    q: `Wie kann das über Bord gehen von Personen verhindert werden?`,
    opts: [`Mit einer Sicherheitsleine (Lifebelt)`, `Mit einer Bergeleine (Lifesling)`, `Mit einer Rettungsweste`, `Das über Bord gehen kann nur durch sorgsames Verhalten an Bord verhindert werden`],
    correct: 0,
    exp: `Über-Bord-Gehen verhindern: Sicherheitsleine (Lifebelt).`,
    ref: `Sicherheit`
  },
  {
    id: 224, cat: `sicherheit`,
    q: `Sie empfangen einen Notruf am Funk. Wie verhalten Sie sich?`,
    opts: [`Ich nehme den Notruf auf und leite ihn an die Küstenfunkstelle weiter. Zu mehr bin ich als Schiffsführer einer Jacht nicht verpflichtet`, `Aufnahme des Notrufes. Wenn ich in der Lage bin, Hilfe zu leisten, habe ich eine Bestätigung des Empfangs der Notmeldung zu senden`, `Ich unternehme nichts, damit ich die professionellen Hilfsmannschaften nicht störe`, `Ich notiere den Notruf im Logbuch und teile das im nächsten Hafen dem Hafenkapitän mit`],
    correct: 1,
    exp: `Notruf empfangen: aufnehmen, wenn ich helfen kann, Empfang bestätigen.`,
    ref: `Seefunk`
  },
  {
    id: 225, cat: `sicherheit`,
    q: `Welches Manöver sollte von jedem Crewmitglied als Rudergänger geübt werden?`,
    opts: [`Anlegen unter Maschine`, `Ablegen unter Maschine`, `Person über Bord`, `Leinen werfen`],
    correct: 2,
    exp: `Person über Bord sollte jedes Crewmitglied als Rudergänger üben.`,
    ref: `Sicherheit`
  },
  {
    id: 226, cat: `sicherheit`,
    q: `Was kontrollieren Sie bei der Übernahme bei Seenothandfackeln?`,
    opts: [`Die Herstellermarke`, `Die DIN-Norm`, `Das Ablaufdatum`, `Das Herstellungsdatum`],
    correct: 2,
    exp: `Seenothandfackeln: Ablaufdatum kontrollieren.`,
    ref: `Sicherheit`
  },
  {
    id: 227, cat: `sicherheit`,
    q: `Was ist nach dem Ruf Person über Bord besonders wichtig?`,
    opts: [`Rettungsmittel ausbringen und Information an die nächste Küstenfunkstelle`, `Ruhe bewahren, Kurs beibehalten und mit der Crew das Manöver besprechen`, `Sofort Notsignal absetzen und auf Hilfe warten`, `Ruhe bewahren, Sofortmaßnahmen einleiten, sich möglichst nicht vom Opfer entfernen`],
    correct: 3,
    exp: `PoB: Ruhe, Sofortmaßnahmen, nicht vom Opfer entfernen.`,
    ref: `Sicherheit`
  },
  {
    id: 228, cat: `sicherheit`,
    q: `Was führen Sie im Hinblick auf die Sicherheit durch, wenn ein neues Crewmitglied an Bord kommt?`,
    opts: [`Erklärung der Bordtoilette`, `Erklären von Antrieb und Maschine`, `Unter anderem eine Sicherheitseinweisung`, `Einteilung des Crewmitgliedes in den Wachplan`],
    correct: 2,
    exp: `Neues Crewmitglied: u.a. Sicherheitseinweisung durchführen.`,
    ref: `Sicherheit`
  },
  {
    id: 229, cat: `sicherheit`,
    q: `Muss eine Jacht für den Fahrtenbereich 1 lt Jachtzulassungsverordnung mit einer EPIRB ausgerüstet sein?`,
    opts: [`Ja`, `Nur, wenn die Jacht über 12 Meter lang ist`, `Nur, wenn die Jacht für mehr als 12 Personen zugelassen ist`, `Nein`],
    correct: 3,
    exp: `Nein, EPIRB ist für FB1 laut Jachtzulassungsverordnung nicht vorgeschrieben.`,
    ref: `Rechtskunde`
  },
  {
    id: 230, cat: `sicherheit`,
    q: `Sind Sie als Schiffsführer zur Hilfeleistung auf See verpflichtet?`,
    opts: [`Schiffsführer sind zur Hilfeleistung auf See nur verpflichtet, wenn Seenotsignale abgegeben wurden`, `Schiffsführer sind zur Hilfeleistung auf See nicht verpflichtet, es gehört aber zur guten Seemannschaft`, `Ja, jeder Schiffsführer ist zur Hilfeleistung auf See verpflichtet`, `Nein, nur Schiffsführer der Berufsschifffahrt sind zur Hilfeleistung verpflichtet`],
    correct: 2,
    exp: `Jeder Schiffsführer ist zur Hilfeleistung auf See verpflichtet.`,
    ref: `Rechtskunde`
  },
  {
    id: 231, cat: `sicherheit`,
    q: `Es droht Sturm und Sie werden nicht mehr rechtzeitig einen Schutzhafen erreichen. Was tun Sie unter anderem?`,
    opts: [`Ohne weitere Maßnahmen wie geplant weiterfahren, Jachten können auch bei Sturm problemlos gesteuert werden`, `Vorbereiten der Rettungsinsel`, `Sofort Treibanker ausbringen`, `Alle Luken und Seeventile schließen, Rettungswesten und Lifebelts anlegen`],
    correct: 3,
    exp: `Sturm droht: Luken/Seeventile schließen, Rettungswesten + Lifebelts anlegen.`,
    ref: `Sicherheit`
  },
  {
    id: 232, cat: `sicherheit`,
    q: `Welches Verhalten an Bord dient der aktiven Sicherheit?`,
    opts: [`Das sichere Belegen aller Klampen mit einem Palstek`, `Das Schließen aller Seeventile, vor allem des Ventils für den Kühlwassereinlass`, `Fender nach Gebrauch nur auf das Deck legen und weiter an der Reling befestigt lassen, damit sie im Bedarfsfall schneller verwendbar sind`, `Tragen von Bordschuhen bei Arbeiten an Deck`],
    correct: 3,
    exp: `Aktive Sicherheit: Bordschuhe bei Arbeiten an Deck tragen.`,
    ref: `Sicherheit`
  },
  {
    id: 233, cat: `sicherheit`,
    q: `Mit welchem Gerät können Sie Navigations- und Wetterwarnungen empfangen?`,
    opts: [`Mit einem für Fahrtbereich 1 Jachten vorgeschriebenen Satellitenempfänger`, `Mit dem für Fahrtbereich 1 Jachten vorgeschriebenen Rundfunkgerät`, `Mit dem für Fahrtbereich 1 Jachten vorgeschriebenen Navtex Gerät`, `Mit einem für Fahrtbereich 1 Jachten vorgeschriebenen GMDSS Seefunkgerät`],
    correct: 1,
    exp: `Wettermeldungen über das vorgeschriebene Rundfunkgerät.`,
    ref: `Seefunk`
  },
  {
    id: 234, cat: `sicherheit`,
    q: `Was bedeutet der Begriff Lenzen vor Topp und Takel?`,
    opts: [`Ein leck geschlagenes Schiff wird mit allen zur Verfügung stehenden Mitteln gelenzt`, `Diesen Begriff gibt es in der Seefahrt nicht`, `mit geborgenen Segeln vor dem Wind ablaufen und Leinen zur Kursstabilisierung nachschleppen`, `Eine seemännische Arbeit, die das Aufdrüseln von Leinen verhindern soll`],
    correct: 2,
    exp: `Lenzen vor Topp und Takel: geborgene Segel, vor dem Wind ablaufen, Leinen nachschleppen.`,
    ref: `Sicherheit`
  },
  {
    id: 235, cat: `sicherheit`,
    q: `Mit welchen Seenotsignalen muss eine Jacht für den Fahrtbereich 1 lt Jachtzulassungsverordnung mindestens ausgerüstet sein?`,
    opts: [`Mit einem Signalhorn und einer wasserdichten Signallampe`, `Mit mindestens drei Handfackeln`, `Mit mindestens 3 orangen Rauchtöpfen`, `Mit mindestens drei roten Fallschirmraketen`],
    correct: 0,
    exp: `FB1: Signalhorn + wasserdichte Signallampe.`,
    ref: `Rechtskunde`
  },
  {
    id: 236, cat: `sicherheit`,
    q: `Sie geraten in eine Legerwall-Situation und ihre Maschine springt nicht an. Was können Sie tun?`,
    opts: [`Auf einer Segeljacht, versuchen unter Segel aus dem Legerwall zu segeln`, `Unter anderem versuchen ein Auflaufen mit dem Anker zu verhindern`, `In einer Legerwall Situation kann man ohne Maschinenantrieb nichts mehr gegen das Auflaufen unternehmen`, `Versuchen, mit dem Bootshaken ein Auflaufen zu verhindern`],
    correct: 1,
    exp: `Legerwall + Maschine streikt: mit Anker Auflaufen verhindern.`,
    ref: `Sicherheit`
  },
  {
    id: 237, cat: `sicherheit`,
    q: `Welche Bereiche der Jacht sind besonders brandgefährdet?`,
    opts: [`Navigationsplatz, Bordtoilette`, `Badeplattform, Backskiste`, `Ankerkasten, Steuerstand`, `Gasanlage, Pantry, Maschinenraum`],
    correct: 3,
    exp: `Brandgefährdete Bereiche: Gasanlage, Pantry, Maschinenraum.`,
    ref: `Sicherheit`
  },
  {
    id: 238, cat: `sicherheit`,
    q: `Welche Sofortmaßnahmen treffen Sie bei einem Kabelbrand?`,
    opts: [`Die Batterien abklemmen, Brand mit einer Löschdecke löschen`, `Die Batterien abklemmen, der Brand sollte dann schnell von selbst erlöschen`, `Die Batterien abklemmen, Brand mit Feuerlöscher der Klasse C löschen`, `Die Batterien abklemmen, Brand mit viel Wasser löschen`],
    correct: 0,
    exp: `Kabelbrand: Batterien abklemmen, mit Löschdecke löschen.`,
    ref: `Sicherheit`
  },
  {
    id: 239, cat: `sicherheit`,
    q: `Wann geben Sie Ihr Schiff auf?`,
    opts: [`Wenn die Crew entscheidet, in die Rettungsinsel zu steigen`, `Gar nicht, der Kapitän verlässt das sinkende Schiff nicht`, `Sofort bei einem Wassereinbruch`, `Wenn sicher ist, dass das Schiff nicht mehr zu retten ist`],
    correct: 3,
    exp: `Schiff aufgeben, wenn sicher ist, dass es nicht mehr zu retten ist.`,
    ref: `Sicherheit`
  },
  {
    id: 240, cat: `sicherheit`,
    q: `Auf welchem Kanal wird ein digitaler Seenotalarm ausgelöst?`,
    opts: [`Auf dem UKW-Kanal 10`, `Auf dem UKW-Kanal 53`, `Auf dem UKW-Kanal 16`, `Auf dem UKW-Kanal 70`],
    correct: 3,
    exp: `Digitaler Seenotalarm: UKW-Kanal 70.`,
    ref: `Seefunk`
  },
  {
    id: 241, cat: `technik`,
    q: `Nach welchem Kriterium wird der Motorölwechsel beim Schiffsmotor meist gemacht?`,
    opts: [`nach gelaufenen Motorstunden`, `nach Farbe des Motoröles`, `nach verbrauchtem Motoröl`, `nach gefahrenen Seemeilen`],
    correct: 0,
    exp: `Motorölwechsel erfolgt meist nach Motorstunden.`,
    ref: `Motoren`
  },
  {
    id: 242, cat: `technik`,
    q: `Was versteht man unter ökonomischer Fahrt?`,
    opts: [`Fahrt bei der man den kürzesten Weg zum Ziel fährt`, `Fahrt mit einer Motordrehzahl bei der man pro Liter Treibstoff die größte Distanz zurücklegt`, `Fahrt mit einer Motordrehzahl bei der man in der kürzesten Zeit zum Ziel kommt`, `Fahrt bei der man Strom und Wind ausnutzt um Treibstoff zu sparen`],
    correct: 1,
    exp: `Ökonomische Fahrt: größte Distanz pro Liter Treibstoff.`,
    ref: `Motoren`
  },
  {
    id: 243, cat: `technik`,
    q: `Was ist ein Nachteil der direkten Kühlung?`,
    opts: [`komplizierter Einbau`, `es können keine Frostschutzmittel verwendet werden`, `es müssen Frostschutzmittel verwendet werden`, `teurer in der Anschaffung`],
    correct: 1,
    exp: `Direkte Kühlung: keine Frostschutzmittel verwendbar.`,
    ref: `Motoren`
  },
  {
    id: 244, cat: `technik`,
    q: `Was sollte bei Grundberührung mit dem Außenbordmotor brechen?`,
    opts: [`Scherstift`, `Schaft des Motors`, `Zahnradkupplung`, `Motorstift`],
    correct: 0,
    exp: `Bei Grundberührung soll der Scherstift des Außenborders brechen.`,
    ref: `Motoren`
  },
  {
    id: 245, cat: `technik`,
    q: `Was ist ein Nachteil des trockenen Auspuffsystemes bei Sportbooten?`,
    opts: [`das Meeressalz setzt sich in den trockenen Leitungen fest`, `die heiße Auspuffleitung erhitzt den Motor zusätzlich`, `die heiße Auspuffleitung muss gut isoliert sein`, `die trockenen Auspuffleitungen zerfallen in kurzer Zeit`],
    correct: 2,
    exp: `Trockener Auspuff: heiße Leitung muss gut isoliert sein.`,
    ref: `Motoren`
  },
  {
    id: 246, cat: `technik`,
    q: `Hat der Schiffsinnenborder einen Luftfilter?`,
    opts: [`nein, die Luft strömt durch ein Ablagerungslabyrinth am Motorblock.`, `ja, es dient nur zum Fernhalten von Insekten`, `ja, es reinigt die angesaugte Luft bevor sie in den Motor kommt.`, `nein, durch die reine Luft am Meer erübrigt sich ein Luftfilter.`],
    correct: 2,
    exp: `Ja, der Schiffsinnenborder hat einen Luftfilter.`,
    ref: `Motoren`
  },
  {
    id: 247, cat: `technik`,
    q: `Was bezeichnet man beim Schiffsmotor als ‚nassen Auspuff“?`,
    opts: [`ein Auspuff durch den das Kühlwasser eingesaugt wird`, `ein Auspuff bei dem die Auspuffgase mit Wasser gekühlt werden.`, `ein Auspuff der unter der Wasserlinie liegt`, `ein Auspuff bei dem auch flüssiger Treibstoff entweicht`],
    correct: 1,
    exp: `Nasser Auspuff: Auspuffgase mit Wasser gekühlt.`,
    ref: `Motoren`
  },
  {
    id: 248, cat: `technik`,
    q: `Wie wirkt der Radeffekt bei einem Zwei-Schrauben-Schiff in der Regel?`,
    opts: [`die Drehrichtungen der Schrauben sind gegenläufig, die Radeffekte heben sich auf`, `der Radeffekt wird größer in Kurvenfahrt`, `weil die Schrauben nicht in der Kielrichtung wirken kommt es zu keinem Radeffekt`, `der Radeffekt ist der Gleiche wie bei einer Wellenanlage mit einem Propeller`],
    correct: 0,
    exp: `Zwei-Schrauben-Schiff: gegenläufig, Radeffekte heben sich auf.`,
    ref: `Motoren`
  },
  {
    id: 249, cat: `technik`,
    q: `Wie kann man Benzinmotoren erkennen?`,
    opts: [`am Treibstoff: Benzin verdunstet nicht, Diesel sofort`, `an den Zündkerzen`, `Benzinmotoren haben nur 6-stellige Motornummern`, `an der Einspritzpumpe`],
    correct: 1,
    exp: `Benzinmotoren sind an den Zündkerzen erkennbar.`,
    ref: `Motoren`
  },
  {
    id: 250, cat: `technik`,
    q: `Warum führt Luft in der Dieselleitung oft zum Stillstand des Dieselmotors?`,
    opts: [`weil die Luft den Treibstofffilter durch Oxydationsprodukte verstopft`, `weil die Luft die Rücklaufleitung blockiert`, `weil die Luft die Komprimierung des Treibstoffes verhindert`, `weil die Luft die Dieselpest verursacht`],
    correct: 2,
    exp: `Luft in Dieselleitung verhindert Komprimierung des Treibstoffs.`,
    ref: `Motoren`
  },
  {
    id: 251, cat: `technik`,
    q: `Was ist eine indirekte Kühlung?`,
    opts: [`Kühlung durch Zweistufengebläse`, `Kühlung durch Wassermantel über dem Schalldämpfer`, `Kühlung durch Peltiersystem`, `Kühlung über Wärmetauscher`],
    correct: 3,
    exp: `Indirekte Kühlung = Kühlung über Wärmetauscher (2-Kreis-System).`,
    ref: `Motoren`
  },
  {
    id: 252, cat: `technik`,
    q: `Wie kann ein Außenbordmotor entsalzt werden?`,
    opts: [`man montiert den Außenbordmotor in einem Süßwasserfass und lässt ihn einige Zeit laufen`, `man entlüftet die Kühlung und schüttet Süßwasser in die Entlüftungsschraube`, `man besprüht die Kühlkanäle während des Betriebes mit Kriechöl`, `man nimmt den Motor aus dem Wasser und lässt ihn fünf Minuten ohne Wasserberührung laufen`],
    correct: 0,
    exp: `Außenbordmotor entsalzen: in Süßwasserfass laufen lassen.`,
    ref: `Motoren`
  },
  {
    id: 253, cat: `technik`,
    q: `Wo wird die Sicherheitskordel (Notstop) des Aussenborders befestigt?`,
    opts: [`am Heck des Bootes`, `nirgends, sie hängt frei zur Betätigung im Notfall`, `am Handgelenk des Fahrers`, `am Handgelenk des Beifahrers`],
    correct: 2,
    exp: `Notstop-Sicherheitskordel am Handgelenk des Fahrers.`,
    ref: `Motoren`
  },
  {
    id: 254, cat: `technik`,
    q: `Welches Bauteil sorgt für den Kreislauf des Motoröls durch die Lager des Motors?`,
    opts: [`eine vom Pleuel betriebene Pumpe`, `eine Ölfilterpumpe`, `eine Zahnradpumpe`, `eine Zahnstangenförderung`],
    correct: 2,
    exp: `Motorölkreislauf: Zahnradpumpe.`,
    ref: `Motoren`
  },
  {
    id: 255, cat: `technik`,
    q: `Welchen Motorschaden kann Wasser im Motoröl anzeigen?`,
    opts: [`Undichtigkeit zwischen Öltank und Wassertank`, `Undichtigkeit zwischen Kühlkreislauf und Ölkreislauf`, `Undichtigkeit zwischen Wasserfilter und Ölfilter`, `Undichtigkeit zwischen Kühlkreislauf und Auspuffsystem`],
    correct: 1,
    exp: `Wasser im Öl: Undichtigkeit zwischen Kühl- und Ölkreislauf.`,
    ref: `Motoren`
  },
  {
    id: 256, cat: `technik`,
    q: `Welche Anschlussleitungen brauchen Treibstofftanks außer der Öffnung zum Tanken?`,
    opts: [`Ansaugleitung, Rückflussleitung, Entlüftung`, `Zählerleitung, Motordruckausgleichsleitung, Treibstoffabsaugleitung`, `Gaszug, Pumpenleitung, Abflussleitung`, `Absaugleitung, Gaszuleitung, Treibstoffausgleichsleitung`],
    correct: 0,
    exp: `Treibstofftank-Anschlüsse: Ansaugleitung, Rückflussleitung, Entlüftung.`,
    ref: `Motoren`
  },
  {
    id: 257, cat: `technik`,
    q: `Warum soll man bei längeren Stehzeiten den Treibstofftank vollfüllen?`,
    opts: [`damit im Falle von Feuer der Tank brennt und nicht das Schiff`, `damit das Schiff schwerer im Wasser liegt`, `damit feuchte Luft von außen weniger Kondenswasser im Tank bilden kann`, `damit zur Sicherheit immer volle Reserve vorhanden ist`],
    correct: 2,
    exp: `Tank vollfüllen: weniger Kondenswasser durch feuchte Luft.`,
    ref: `Motoren`
  },
  {
    id: 258, cat: `technik`,
    q: `Warum ist Wasser im Benzin gefährlich?`,
    opts: [`Es ist ungefährlich, moderne Motoren verarbeiten Wasser mit etwas weißem Rauch.`, `Das schwerere Wasser sammelt sich in der Schwimmerkammer im Vergaser und der Motor stirbt ab`, `Das Wasser bildet mit Benzin explosive Gase`, `Das Wasser bildet Rußbrücken über die Elektroden der Zündkerzen.`],
    correct: 1,
    exp: `Wasser in Benzin: sammelt sich in Schwimmerkammer, Motor stirbt ab.`,
    ref: `Motoren`
  },
  {
    id: 259, cat: `technik`,
    q: `Wie vermindern Sie die Explosionsgefahr der Gase im Motorraum bei Benzin-Innenbordmotoren?`,
    opts: [`durch die Bilgepumpe, welche die in Luft absinkenden Benzindämpfe absaugt`, `durch mindestens zwei Minuten Öffnen des Motorraumdeckels`, `durch Überbordhängen eines Kupferkabels`, `durch Zwangs-Luftabsaugung des Motorraumes`],
    correct: 3,
    exp: `Explosionsgefahr Motorraum: Zwangs-Luftabsaugung.`,
    ref: `Motoren`
  },
  {
    id: 260, cat: `technik`,
    q: `Warum gibt es im Motorraum von Schiffen automatische Feuerlöscher?`,
    opts: [`weil die automatische Anlage den Nachbrand unter Kontrolle hält`, `weil man bei händischem Löschen nicht an den Brandherd kommt`, `weil bei einem Motorbrand die Motorraumabdeckung nicht geöffnet werden sollte`, `weil bei händischem Löschen zu hohe Verbrennungsgefahr besteht`],
    correct: 2,
    exp: `Automatische Feuerlöscher: Motorraumabdeckung sollte nicht geöffnet werden.`,
    ref: `Sicherheit`
  },
  {
    id: 261, cat: `technik`,
    q: `Wann deutet weißer Rauch im Auspuff einen Schaden im Motor an?`,
    opts: [`wenn er vom Motoröl kommt`, `wenn er vom Luftfilter kommt`, `wenn er vom Kühlwasser kommt`, `wenn er vom Tau im Auspuff kommt`],
    correct: 2,
    exp: `Weißer Rauch deutet auf Kühlwasser im Zylinder hin.`,
    ref: `Motoren`
  },
  {
    id: 262, cat: `technik`,
    q: `Welchen Defekt kann blauer Rauch im Auspuff anzeigen?`,
    opts: [`abgenütztes Getriebeöl`, `abgenützte Kolbenringe`, `abgenützte Ölfilter`, `abgenützte Ölpumpe`],
    correct: 1,
    exp: `Blauer Rauch: abgenützte Kolbenringe (Öl verbrennt).`,
    ref: `Motoren`
  },
  {
    id: 263, cat: `technik`,
    q: `Wozu dient ein Motorölfilter?`,
    opts: [`der Ölfilter ist ein Indikator. Ist das Öl verbraucht, verfärbt er sich`, `bei einem Ölwechsel muss das neue Öl durch den Filter rinnen damit es wirksam wird`, `es filtert kleine Metallspäne und andere Verunreinigungen aus`, `es filtert das Öl vor dem Eintritt in den Motorblock`],
    correct: 2,
    exp: `Motorölfilter: filtert Metallspäne und andere Verunreinigungen aus.`,
    ref: `Motoren`
  },
  {
    id: 264, cat: `technik`,
    q: `Warum ist Benzin als Treibstoff gefährlicher als Diesel?`,
    opts: [`weil Benzindampf ein explosionsfähiges Gemisch mit Salz erzeugt`, `weil Benzindampf ein explosionsfähiges Gemisch mit Luft erzeugt`, `weil Benzindampf ein explosionsfähiges Gemisch mit Wasser erzeugt`, `weil Benzindampf ein explosionsfähiges Gemisch mit Buthangas erzeugt`],
    correct: 1,
    exp: `Benzindampf + Luft = explosives Gemisch.`,
    ref: `Motoren`
  },
  {
    id: 265, cat: `technik`,
    q: `Was lesen Sie an Bord üblicherweise an einem Manometer ab?`,
    opts: [`den Druck der Luft im Turbolader`, `den Druck des Motoröls`, `den Druck des Kühlwassers im Wärmetauscher`, `den Druck im Wasserabscheider`],
    correct: 1,
    exp: `Manometer zeigt meist den Druck des Motoröls an.`,
    ref: `Motoren`
  },
  {
    id: 266, cat: `technik`,
    q: `Wie oft sollten Sie die Opferanoden kontrollieren?`,
    opts: [`mindestens alle 5 Tage`, `mindestens alle 3 Jahre`, `mindestens 1x im Jahr`, `mindestens alle 6 Jahre`],
    correct: 2,
    exp: `Opferanoden mindestens 1x jährlich kontrollieren.`,
    ref: `Schiffstechnik`
  },
  {
    id: 267, cat: `technik`,
    q: `Wie nennt man Boote die ihre Rumpfgeschwindigkeit nicht wesentlich überschreiten?`,
    opts: [`Breitrumpfer`, `Verdränger`, `Segelboote`, `Gleiter`],
    correct: 1,
    exp: `Boote, die Rumpfgeschwindigkeit nicht überschreiten = Verdränger.`,
    ref: `Schiffstechnik`
  },
  {
    id: 268, cat: `technik`,
    q: `Der Motor wird zu heiß. Ursache könnte sein?`,
    opts: [`Wasserabscheider verstopft`, `elektrisches Regelventil der Wasserpumpe ist ausgefallen`, `Seewassertemperatur ist zu hoch`, `Impeller defekt`],
    correct: 3,
    exp: `Motor zu heiß: häufig defekter Impeller.`,
    ref: `Motoren`
  },
  {
    id: 269, cat: `technik`,
    q: `Beim Viertaktmotor ist welcher Takt der Arbeitstakt?`,
    opts: [`der 2. Takt`, `der 2. Und 4. Takt`, `der 3. Takt`, `beim Diesel der 2. Takt, beim Benzinmotor der 3. Takt`],
    correct: 2,
    exp: `Viertaktmotor: 3. Takt ist der Arbeitstakt.`,
    ref: `Motoren`
  },
  {
    id: 270, cat: `technik`,
    q: `Warum kann ein Dieselmotor nach Abstellen weiterlaufen?`,
    opts: [`die Zündung wurde nicht unterbrochen`, `die Kühlung muss erst die Temperatur auf unter 60 Grad abbauen`, `der Treibstoff im Treibstofffilter muss noch verbraucht werden`, `die Kraftstoffpumpe wurde nicht auf Nullförderung gestellt`],
    correct: 3,
    exp: `Diesel läuft nach Abstellen weiter: Kraftstoffpumpe nicht auf Nullförderung.`,
    ref: `Motoren`
  },
  {
    id: 271, cat: `technik`,
    q: `Was versteht man unter Fremdzündung?`,
    opts: [`Zündung durch Einspritzung in hoch komprimierte Luft`, `Zündung mittels Zündkerzen`, `Explosion von brennbaren Flüssigkeiten`, `Zündung mittels Glühkerzen`],
    correct: 1,
    exp: `Fremdzündung = Zündung mittels Zündkerzen (Benzinmotor).`,
    ref: `Motoren`
  },
  {
    id: 272, cat: `technik`,
    q: `Was kann entstehen wenn der Luftfilter eines Dieselmotors verstopft ist?`,
    opts: [`blauer Rauch im Auspuff`, `Zylinderexplosion`, `Dieselpest`, `schwarzer Rauch im Auspuff`],
    correct: 3,
    exp: `Verstopfter Luftfilter beim Diesel: schwarzer Rauch.`,
    ref: `Motoren`
  },
  {
    id: 273, cat: `technik`,
    q: `Warum müssen Sie den Keilriemen regelmäßig kontrollieren?`,
    opts: [`ohne Keilriemen fällt die Zündung aus`, `ohne Keilriemen kann die Kühlung ausfallen`, `ohne Keilriemen arbeitet die Bilgepumpe nicht`, `ohne Keilriemen kann die Schmierung ausfallen`],
    correct: 1,
    exp: `Keilriemen kontrollieren - ohne ihn kann die Kühlung ausfallen.`,
    ref: `Motoren`
  },
  {
    id: 274, cat: `technik`,
    q: `Aus dem Auspuff tritt ständig schwarzer Rauch aus. Was kann das bedeuten?`,
    opts: [`Luftfilter verschmutzt`, `Wasser im Zylinder (Zylinderkopfdichtung defekt)`, `zu geringer Öldruck`, `Motoröl wird verbrannt`],
    correct: 0,
    exp: `Schwarzer Rauch: Luftfilter verschmutzt.`,
    ref: `Motoren`
  },
  {
    id: 275, cat: `technik`,
    q: `Wozu gibt es manchmal eine Handpumpe am Filtergehäuse des Treibstofffilters?`,
    opts: [`zum Zurückpumpen`, `zum Entlüften`, `zum Auspumpen`, `zum manuellen Gas geben`],
    correct: 1,
    exp: `Handpumpe am Treibstofffilter: zum Entlüften der Dieselleitung.`,
    ref: `Motoren`
  },
  {
    id: 276, cat: `technik`,
    q: `Was bewirkt Abnützung an den Schaufeln eines schnell drehenden Propellers?`,
    opts: [`Kavitation`, `Saures Wasser`, `Elektrolyse`, `Plankton im Wasser`],
    correct: 0,
    exp: `Propellerabnützung durch Kavitation (Dampfblasen).`,
    ref: `Motoren`
  },
  {
    id: 277, cat: `technik`,
    q: `Aus dem Auspuff tritt ständig blauer Rauch aus. Was kann das bedeuten?`,
    opts: [`zu hoher Ölverbrauch`, `Motor bekommt zu wenig Luft`, `Zylinderkopfdichtung defekt`, `kein Kühlwasser im Auspuff`],
    correct: 0,
    exp: `Blauer Rauch: zu hoher Ölverbrauch.`,
    ref: `Motoren`
  },
  {
    id: 278, cat: `technik`,
    q: `Welche Treibstoffe werden für Antriebsmotoren von Sportbooten am meisten verwendet?`,
    opts: [`Methanol, Leichtöl`, `Schweröl, Leichtbenzin`, `Kerosin, Gasöl`, `Benzin, Diesel`],
    correct: 3,
    exp: `Sportbootmotoren: Benzin oder Diesel.`,
    ref: `Motoren`
  },
  {
    id: 279, cat: `technik`,
    q: `Sie verbrauchen 25 l Treibstoff pro Stunde bei 20 kn Fahrt. Ihr Tankinhalt ist 400 l, wie groß ist Ihre Reichweite?`,
    opts: [`160 sm`, `200 sm`, `500 sm`, `320 sm`],
    correct: 3,
    exp: `Reichweite = 20 kn × (400 l / 25 l/h) = 320 sm.`,
    ref: `Motoren`
  },
  {
    id: 280, cat: `technik`,
    q: `Wodurch kann weißer Rauch im Auspuff entstehen?`,
    opts: [`Wasserdampf`, `Öldampf`, `Luftverschmutzung`, `diesiges Wetter`],
    correct: 0,
    exp: `Weißer Rauch = Wasserdampf.`,
    ref: `Motoren`
  },
  {
    id: 281, cat: `technik`,
    q: `Warum müssen Wendegetriebe oft gekühlt werden?`,
    opts: [`Weil der Motor das Getriebe durch Wärmeleitung erhitzt`, `Weil ein Teil des Getriebes durch die Auspuffgase erhitzt wird`, `Weil beim Manövrieren die Schaltwärme frei wird`, `Weil ein Teil der Motorleistung im Getriebe verbraucht wird`],
    correct: 3,
    exp: `Wendegetriebe wird gekühlt, weil Motorleistung dort verbraucht wird.`,
    ref: `Motoren`
  },
  {
    id: 282, cat: `technik`,
    q: `Was versteht man unter Eigenzündung?`,
    opts: [`Zündung mittels Zündkerzen`, `Zündung durch Einspritzung in hoch komprimierte Luft`, `Zündung durch Einspritzung in den Vergaser`, `Zündung mittels Glühkerzen`],
    correct: 1,
    exp: `Eigenzündung: Zündung durch Einspritzung in hoch komprimierte Luft (Diesel).`,
    ref: `Motoren`
  },
  {
    id: 283, cat: `technik`,
    q: `Wofür dient die Schraube unten am Wasserabscheider?`,
    opts: [`zum Ablassen des Treibstoffes`, `zum Öffnen des Filtergehäuses`, `zum Ablassen des Wassers`, `zum Einfüllen des Wassers`],
    correct: 2,
    exp: `Schraube am Wasserabscheider zum Ablassen des Wassers.`,
    ref: `Motoren`
  },
  {
    id: 284, cat: `technik`,
    q: `Wozu dient ein Schwanenhals im Auspuffsystem?`,
    opts: [`er ist eine Verlängerung um den Auspuff so hoch wie möglich zu bringen`, `er verhindert, dass Seewasser eindringt`, `er bewirkt, dass nur Gase austreten können`, `er sorgt dafür dass die Leitungen so lange werden, dass keine Resonanzen auftreten`],
    correct: 1,
    exp: `Schwanenhals im Auspuff verhindert Eindringen von Seewasser.`,
    ref: `Motoren`
  },
  {
    id: 285, cat: `technik`,
    q: `Was ist ein Wendegetriebe und welche Funktion erfüllt es?`,
    opts: [`ist ein Getriebe, das die Drehrichtung der Antriebswelle ändert`, `ist ein Getriebe, das die Motordrehzahl zur Welle verdreifacht`, `ist ein Getriebe, das die Wellenrichtung ändert (von horizontal auf Neigung ins Wasser)`, `ist ein Getriebe, das universell angewendet werden kann (kann auch verkehrt herum eingebaut werden)`],
    correct: 0,
    exp: `Wendegetriebe ändert die Drehrichtung der Antriebswelle (Vorwärts/Rückwärts).`,
    ref: `Motoren`
  },
  {
    id: 286, cat: `technik`,
    q: `Welche Motoren brauchen einen Ölanteil im Kraftstoff?`,
    opts: [`Dreizylindermotoren`, `Viertaktmotoren`, `Turbomotoren`, `Zweitaktmotoren`],
    correct: 3,
    exp: `Zweitaktmotoren brauchen Ölanteil im Kraftstoff.`,
    ref: `Motoren`
  },
  {
    id: 287, cat: `technik`,
    q: `Was verdichtet der Turbolader?`,
    opts: [`die Ansaugluft des Motors`, `das Schmieröl der Kolbenringe`, `den Dieselkraftstoff der in die Zylinder eingespritzt wird`, `das Kühlwasser des Motors`],
    correct: 0,
    exp: `Der Turbolader verdichtet die Ansaugluft des Motors.`,
    ref: `Motoren`
  },
  {
    id: 288, cat: `technik`,
    q: `Wann nennt man einen Propeller rechtsgängig?`,
    opts: [`wenn er bei Vorausfahrt gegen die Fahrtrichtung gesehen nach rechts schlägt`, `wenn er bei Achterausfahrt das Heck nach rechts versetzt`, `wenn er bei Achterausfahrt in Bugrichtung gesehen nach rechts schlägt`, `wenn er bei Vorausfahrt in Fahrtrichtung gesehen nach rechts schlägt`],
    correct: 3,
    exp: `Rechtsgängig: Propeller schlägt bei Vorausfahrt von hinten gesehen nach rechts.`,
    ref: `Motoren`
  },
  {
    id: 289, cat: `technik`,
    q: `Was ist die Ursache von milchigem Motoröl?`,
    opts: [`Wasser im Öl`, `Öl ist durch Überhitzung zu heiß geworden, schmiert und kühlt nicht mehr`, `Benzin im Öl`, `Diesel im Öl`],
    correct: 0,
    exp: `Milchiges Motoröl = Wasser im Öl.`,
    ref: `Motoren`
  },
  {
    id: 290, cat: `technik`,
    q: `Welche Routinekontrollen sollten am Schiffsmotor regelmäßig gemacht werden?`,
    opts: [`Impeller öffnen und Wasserabscheider öffnen`, `Wasser im Außenkreis, Öl im Innenkreis`, `Ölstand, Keilriemen, Motorbilge`, `Lüfterzahnriemen, Wasserfluss, Lüfterfilter`],
    correct: 2,
    exp: `Routinekontrollen: Ölstand, Keilriemen, Motorbilge.`,
    ref: `Motoren`
  },
  {
    id: 291, cat: `segel`,
    q: `Welche Want steht unter besonderer Belastung?`,
    opts: [`Die vordere Want`, `Die luvseitige Want`, `Die hintere Want`, `Die leeseitige Want`],
    correct: 1,
    exp: `Die luvseitige Want steht unter besonderer Belastung.`,
    ref: `Rigg`
  },
  {
    id: 292, cat: `segel`,
    q: `Welche Hilfsmittel kann ein Vorsegel haben, um den Anstellwinkel korrekt ein zu stellen?`,
    opts: [`Für die korrekte Einstellung gibt es keine Hilfsmittel`, `Trimmfäden entlang des Achterlieks helfen bei der Einstellung`, `Trimmmarkierungen an den Vorschoten helfen bei der Einstellung`, `Trimmfäden entlang des Vorlieks helfen bei der Einstellung`],
    correct: 3,
    exp: `Trimmfäden am Vorliek helfen beim korrekten Anstellwinkel.`,
    ref: `Segelkunde`
  },
  {
    id: 293, cat: `segel`,
    q: `Wie kann ein Segelschiff nach einem Ruderbruch notfalls noch gesteuert werden?`,
    opts: [`Gar nicht, ein Segelboot ohne Ruder muss abgeschleppt werden`, `Wenn das Ruderblatt noch intakt ist mit der Notpinne`, `Durch einen Treibanker am Heck der Jacht befestigt.`, `Durch Gewichtsverlagerung nach Luv oder nach Lee`],
    correct: 1,
    exp: `Ruderbruch, Ruderblatt intakt: mit Notpinne steuern.`,
    ref: `Sicherheit`
  },
  {
    id: 294, cat: `segel`,
    q: `Wie setzt man ein Lattengroßsegel?`,
    opts: [`Das Großfall wird angeholt, bis der Segelkopf im Masttop ist. Danach das Vorliek des Großsegels kräftig durchsetzen`, `Das Großfall wird gefiert, bis der Segelkopf im Masttop ist. Danach das Vorliek des Großsegels kräftig durchsetzen`, `Die Großschot wird angeholt, bis der Segelkopf im Masttop ist. Danach das Vorliek des Großsegels kräftig durchsetzen`, `Die Großschot wird gefiert, bis der Segelkopf im Masttop ist. Danach das Vorliek des Großsegels kräftig durchsetzen`],
    correct: 0,
    exp: `Lattengroßsegel: Großfall anholen, dann Vorliek durchsetzen.`,
    ref: `Segelkunde`
  },
  {
    id: 295, cat: `segel`,
    q: `Welche Maßnahmen sind unter anderem sinnvoll nach einem Mastbruch?`,
    opts: [`Sofern möglich aus den Bruchstücken des Riggs ein behelfsmäßiges Notrigg bauen`, `Die noch am stehenden Gut hängenden Teile des gebrochen Mastes als Treibanker verwenden und mit Maschine weiter fahren`, `Da die noch am stehenden Gut hängenden Teile des gebrochen Mastes in den Propeller der Maschine geraten könnten, kann nur noch Schlepphilfe angefordert werden`, `Sämtliche Teile des Riggs von der Jacht entfernen und mit Maschine weiterfahren`],
    correct: 0,
    exp: `Nach Mastbruch: aus Bruchstücken ein Notrigg bauen.`,
    ref: `Sicherheit`
  },
  {
    id: 296, cat: `segel`,
    q: `Aus welchem Material werden moderne Segel meist gefertigt?`,
    opts: [`Aus Baumwolle`, `Aus Epoxyidharz`, `Aus Polyester`, `Aus Leinen`],
    correct: 2,
    exp: `Moderne Segel: meist aus Polyester (z.B. Dacron).`,
    ref: `Segelkunde`
  },
  {
    id: 297, cat: `segel`,
    q: `Wie funktioniert das Mast-Roll-Reff?`,
    opts: [`Unterliekstrecker fieren und die Reffleine anholen, bis die gewünschte Segelfläche im Mast eingerollt ist. Danach den Unterliekstrecker durchsetzen`, `Großfall fieren und Reffleine anholen, bis die gewünschte Segelfläche im Mast eingerollt ist. Danach Großfall durchsetzen`, `Großfall durchsetzen und Reffleine fieren, bis die gewünschte Segelfläche im Mast eingerollt ist. Danach Reffleine wieder durchsetzen`, `Unterliekstrecker anholen, bis die gewünschte Segelfläche im Mast eingerollt ist`],
    correct: 0,
    exp: `Mast-Roll-Reff: Unterliekstrecker fieren, Reffleine anholen, Segel rollt in den Mast.`,
    ref: `Segelkunde`
  },
  {
    id: 298, cat: `segel`,
    q: `Wie legen Sie unter Segel in Hinblick auf den Wind an einer Boje an?`,
    opts: [`Immer mit leeseitigem Wind`, `Immer gegen den Wind`, `Immer mit dem Wind`, `Immer mit Seitenwind`],
    correct: 1,
    exp: `Unter Segel immer gegen den Wind an der Boje anlegen.`,
    ref: `Segelmanöver`
  },
  {
    id: 299, cat: `segel`,
    q: `Was ist eine Halse und wie läuft sie ab?`,
    opts: [`Eine Kursänderung mit dem Heck durch den Wind. Das Vorsegel muss vorher dicht genommen werden, damit es nicht unkontrolliert auf den anderen Bug schlägt`, `Kursänderung mit dem Heck durch den Wind. Das Großsegel muss vorher dicht genommen werden, damit es nicht unkontrolliert auf den anderen Bug schlägt`, `Eine Kursänderung mit dem Bug durch den Wind. Das Vorsegel muss mit den Vorschoten auf den anderen Bug geholt werden`, `Ein Kursänderung mit dem Bug durch den Wind. Das Großsegel muss mit mit der Großschot auf den anderen Bug geholt werden`],
    correct: 1,
    exp: `Halse: Heck durch den Wind, Großsegel vorher dicht nehmen.`,
    ref: `Segelmanöver`
  },
  {
    id: 300, cat: `segel`,
    q: `Was bedeutet das Kommando Rund Achtern?`,
    opts: [`Eine Anweisung an den Rudergänger, den Bug des Schiffes durch den Wind zu drehen`, `Der Hinweis des Schiffsführers, dass das Heck des Schiffes gerade durch den Wind dreht`, `Eine Anweisung an den Vorschoter, das Vorsegel auf den anderen Bug zu holen`, `Eine Anweisung an den Rudergänger, das Heck des Schiffes durch den Wind zu drehen`],
    correct: 3,
    exp: `Rund Achtern = Anweisung an Rudergänger, Heck durch den Wind zu drehen (Halse).`,
    ref: `Segelmanöver`
  },
  {
    id: 301, cat: `segel`,
    q: `Kann ein Boot schneller segeln als mit der Geschwindigkeit des wahren Windes?`,
    opts: [`Ja, außer auf Kurs vor dem Wind`, `Ja, auf allen Kursen`, `Ja, aber nur auf Kurs vor dem Wind`, `Nein`],
    correct: 0,
    exp: `Ein Boot kann schneller segeln als der wahre Wind, außer vor dem Wind.`,
    ref: `Segelkunde`
  },
  {
    id: 302, cat: `segel`,
    q: `Wie nennt man das nebenstehend abgebildete Diagramm?`,
    opts: [`VMG-Diagramm`, `Höhendiagramm`, `Schmetterlingsdiagramm`, `Polardiagramm`],
    correct: 3,
    exp: `Polardiagramm: Sollgeschwindigkeit nach Wind und Kurs.`,
    ref: `Segelkunde`
  },
  {
    id: 303, cat: `segel`,
    q: `Was bewirkt ein weit nach vorne eingestellter Vorschot-Holepunkt?`,
    opts: [`Das Achterliek des Vorsegels wird schwach, das Unterliek stark durchgesetzt. Das Segel wird im oberen Drittel flach, im unteren eher bauchig`, `Das Achterliek des Vorsegels wird stark, das Unterliek schwach durchgesetzt. Das Segel wird im oberen Drittel flach, im unteren eher bauchig`, `Das Achterliek des Vorsegels wird stark, das Unterliek schwach durchgesetzt. Das Segel wird im oberen Drittel bauchig, im unteren eher flach`, `Das Achterliek des Vorsegels wird schwach, das Unterliek stark durchgesetzt. Das Segel wird im oberen Drittel bauchig, im unteren eher flach`],
    correct: 1,
    exp: `Vorschot-Holepunkt vorn: Achterliek stark, Unterliek schwach - oben flach, unten bauchig.`,
    ref: `Segelkunde`
  },
  {
    id: 304, cat: `segel`,
    q: `Welche Sofortmaßnahmen unter anderem sind sinnvoll, wenn eine Want bricht?`,
    opts: [`Sofort halsen, damit die gebrochene Want auf der Leeseite ist`, `Sofort wenden, damit die gebrochene Want auf der Leeseite ist`, `Sofort wenden, damit die gebrochene Want auf der Luvseite ist`, `Sofort halsen, damit die gebrochene Want auf der Luvseite ist`],
    correct: 1,
    exp: `Wantbruch: sofort wenden, damit gebrochene Want leeseitig ist.`,
    ref: `Sicherheit`
  },
  {
    id: 305, cat: `segel`,
    q: `Wie wird ein Baum Rollgroßsegel geborgen?`,
    opts: [`Großfall anholen und das Segel sorgfältig auf den Baum falten`, `Großfall fieren und das Segel sorgfältig auf den Baum falten`, `Unterliekstrecker fieren und Reffleine anholen, bis das Segel in den Mast gerollt ist`, `Großfall fieren und Reffleine anholen, bis das Segel in den Baum gerollt ist`],
    correct: 3,
    exp: `Baum-Rollgroß bergen: Großfall fieren, Reffleine anholen, Segel rollt in Baum.`,
    ref: `Segelkunde`
  },
  {
    id: 306, cat: `segel`,
    q: `Welche Segel setzen Sie auf Kurs am Wind bei etwa 3 Beaufort?`,
    opts: [`Spinnaker, Großsegel`, `Sturmfock, Großsegel`, `Genua, Trysegel`, `Genua, Großsegel`],
    correct: 3,
    exp: `Kurs am Wind, 3 Bft: Genua und Großsegel.`,
    ref: `Segelkunde`
  },
  {
    id: 307, cat: `segel`,
    q: `Welche Vorteile hat ein sogenannter Langkiel?`,
    opts: [`Die Jacht ist etwas luvgieriger und kann damit härter am Wind gesegelt werden`, `Die Jacht ist wenig wendig aber sehr kursstabil`, `Die Jacht ist sehr wendig aber wenig kursstabil`, `Die Jacht ist etwas leegieriger und kann damit schneller am Wind gesegelt werden`],
    correct: 1,
    exp: `Langkiel: wenig wendig aber sehr kursstabil.`,
    ref: `Segel- und Bootskunde D1`
  },
  {
    id: 308, cat: `segel`,
    q: `Wie wird die Stabilität in der Regel bei einem Mehrrumpfsegelboot erreicht?`,
    opts: [`Durch die Gewichtsverteilung (möglichst geringes Gewicht möglichst weit unten). Es ist gewichtsstabil`, `Durch die Form des Rumpfes (möglichst schmal). Es ist formstabil`, `Durch die Gewichtsverteilung (möglichst hohes Gewicht möglichst weit unten). Es ist gewichtsstabil`, `Rumpfes (möglichst breit). Es ist formstabil`],
    correct: 3,
    exp: `Mehrrumpfboot: Form des Rumpfes (breit) - formstabil.`,
    ref: `Segel- und Bootskunde B1`
  },
  {
    id: 309, cat: `segel`,
    q: `Sie legen längsseits unter Segel an, welche Leine sollten sie zurest legen?`,
    opts: [`Eine Achterspring`, `Eine vordere Brustleine`, `Eine Vorspring`, `Eine Vorleine`],
    correct: 2,
    exp: `Längsseits unter Segel: Vorspring zuerst legen.`,
    ref: `Segelmanöver`
  },
  {
    id: 310, cat: `segel`,
    q: `Auf welchem Kurs ist die Abdrift am größten?`,
    opts: [`Auf einem Kurs halber Wind`, `Auf einem Kurs vor dem Wind`, `Auf einem Kurs hart am Wind`, `Auf einem Kurs raumer Wind`],
    correct: 2,
    exp: `Am-Wind-Kurs: größte Abdrift.`,
    ref: `Segel- und Bootskunde A1`
  },
  {
    id: 311, cat: `segel`,
    q: `Wie entsteht der Auftrieb im Segel?`,
    opts: [`Durch ausgedehnte Turbulenzen auf der Leeseite entsteht ein Druck auf der Luvseite des Segels, wodurch die Jacht angetrieben wird`, `Durch unterschiedliche Strömungsgeschwindigkeiten des Windes entlang des Segels, in Luv langsamer, in Lee schneller, entsteht Auftrieb`, `Durch exakt gleiche Strömungsgeschwindigkeiten des Windes entlang des Segels entsteht Auftrieb`, `Durch unterschiedliche Strömungsgeschwindigkeiten des Windes entlang des Segels, in Luv schneller, in Lee lansamer, entsteht Auftrieb`],
    correct: 1,
    exp: `Auftrieb im Segel: Bernoulli - in Luv langsamer, in Lee schneller.`,
    ref: `Segel- und Bootskunde B3`
  },
  {
    id: 312, cat: `segel`,
    q: `Was versteht man unter dem Begriff leegierig?`,
    opts: [`Wenn das Boot selbstständig nach Luv dreht`, `Wenn das Boot nach Luv gesteuert wird`, `Wenn das Boot nach Lee gesteuert wird`, `Wenn das Boot selbstständig nach Lee dreht`],
    correct: 3,
    exp: `Leegierig: Boot dreht selbstständig nach Lee.`,
    ref: `Segel- und Bootskunde B4`
  },
  {
    id: 313, cat: `segel`,
    q: `Was tun Sie auf einer Segeljacht mit Hilfsmaschine unter anderem, wenn eine Person über Bord geht während Sie unter Segel fahren?`,
    opts: [`Maschine starten und mit Retourgang zur über Bord gegangenen Person zurückfahren`, `Zur Unterstützung des unter Segel gefahrenen Manövers die Maschine starten`, `Auf keinen Fall die Maschine starten, da die Person durch den Propeller gefährdet werden könnte`, `Die Maschine starten, damit genügend Strom für die Rettungssysteme bereit steht, aber auf keinen Fall einen Gang einlegen.`],
    correct: 1,
    exp: `PoB unter Segel: Maschine zur Unterstützung starten.`,
    ref: `Sicherheit`
  },
  {
    id: 314, cat: `segel`,
    q: `Was ist ein Polardiagramm?`,
    opts: [`Das Polardiagramm stellt die Sollgeschwindigkeit eines Segelschiffes in Abhängigkeit von der Windstärke und dem Kurs zum Wind dar`, `Das Polardiagramm stellt die maximale Höhe die ein Segelschiff laufen kann dar`, `Das Polardiagramm stellt dar, ab welcher Windstärke ein Segelschiff ins Gleiten kommt`, `Das Polardiagramm stellt die Istgeschwindigkeit eines Segelschiffes in Abhängigkeit von der Windstärke und dem Kurs zum Wind dar`],
    correct: 0,
    exp: `Polardiagramm: Sollgeschwindigkeit nach Windstärke und Kurs zum Wind.`,
    ref: `Segelkunde`
  },
  {
    id: 315, cat: `segel`,
    q: `Was ist beim Kreuzen zu beachten, wenn Sie die voraussichtliche Fahrzeit berechnen wollen?`,
    opts: [`Dass eine Jacht für gewöhnlich auf beiden Bügen unterschiedliche Geschwindigkeit und Höhe läuft`, `Dass eine Jacht für gewöhnlich auf beiden Bügen zwar gleiche Geschwindigkeit aber unterschiedliche Höhe läuft`, `Dass eine Jacht für gewöhnlich auf beiden Bügen gleiche Geschwindigkeit und Höhe läuft`, `Dass eine Jacht für gewöhnlich auf beiden Bügen zwar unterschiedliche Geschwindigkeit aber gleiche Höhe läuft`],
    correct: 0,
    exp: `Beim Kreuzen: unterschiedliche Geschwindigkeit und Höhe auf beiden Bügen.`,
    ref: `Segelkunde`
  },
  {
    id: 316, cat: `segel`,
    q: `Welche Vorteile hat ein sogenannter Kurzkiel?`,
    opts: [`Die Jacht ist wenig wendig aber sehr kursstabil`, `Die Jacht ist etwas leegieriger und kann damit schneller am Wind gesegelt werden`, `Die Jacht ist etwas luvgieriger und kann damit härter am Wind gesegelt werden`, `Die Jacht ist sehr wendig aber wenig kursstabil`],
    correct: 3,
    exp: `Kurzkiel: sehr wendig, aber wenig kursstabil.`,
    ref: `Yachttypen`
  },
  {
    id: 317, cat: `segel`,
    q: `Was ist eine Wende und wie läuft sie ab?`,
    opts: [`Eine Kursänderung mit dem Heck durch den Wind. Das Vorsegel muss vorher dicht genommen werden, damit es nicht unkontrolliert auf den anderen Bug schlägt`, `Eine Kursänderung mit dem Heck durch den Wind. Das Großsegel muss vorher dicht genommen werden, damit es nicht unkontrolliert auf den anderen Bug schlägt`, `Eine Kursänderung mit dem Bug durch den Wind. Das Vorsegel muss mit den Vorschoten auf den anderen Bug geholt werden`, `Eine Kursänderung mit dem Bug durch den Wind. Das Großsegel muss mit mit der Großschot auf den anderen Bug geholt werden`],
    correct: 2,
    exp: `Wende: Bug durch den Wind, Vorsegel mit Vorschoten auf anderen Bug.`,
    ref: `Segelmanöver`
  },
  {
    id: 318, cat: `segel`,
    q: `Was sind die Nachteile einer Rollgenua?`,
    opts: [`Im gerefften Zustand ist der Schnitt des Segels nicht mehr optimal`, `Segellatten können nur noch horizontal eingearbeitet werden`, `Aufgrund des gerollten Segels ist nicht jede Segeltuchgröße realisierbar`, `Segellatten können nur noch vertikal ins Vorsegel eingearbeitet werden`],
    correct: 0,
    exp: `Nachteil Rollgenua: im gereften Zustand nicht optimaler Schnitt.`,
    ref: `Segelkunde`
  },
  {
    id: 319, cat: `segel`,
    q: `Bei welchen Bedingungen sollte eine Sturmfock verwendet werden?`,
    opts: [`Bei leichtem Wind`, `Bei Starkwind oder Sturm`, `Nur bei Kursen vor dem Wind`, `Nur bei Kursen Am Wind`],
    correct: 1,
    exp: `Sturmfock bei Starkwind oder Sturm verwenden.`,
    ref: `Segelkunde`
  },
  {
    id: 320, cat: `segel`,
    q: `Bei welchen Bedingungen sollte eine Genua gesetzt werden?`,
    opts: [`Bei Starkwind`, `Nur bei Kursen vor dem Wind`, `Bei Leichtwind`, `Nur bei Kursen am Wind`],
    correct: 2,
    exp: `Genua bei Leichtwind setzen.`,
    ref: `Segelkunde`
  },
  {
    id: 321, cat: `segel`,
    q: `Welches Segel wird auf einer Slup üblicherweise zuerst gerefft und warum?`,
    opts: [`Das Großsegel um der bei starker Krängung entstehenden Leegierigkeit entgegen zu wirken`, `Das Vorsegel um der durch starke Krängung entstechenden Luvgierigkeit entgegen zu wirken`, `Das Vorsegel um der bei starker Krängung entstehenden Leegierigkeit entgegen zu wirken`, `Das Großsegel, um der durch starke Krängung entstehenden Luvgierigkeit entgegen zu wirken`],
    correct: 3,
    exp: `Auf Slup zuerst Großsegel reffen (gegen Luvgierigkeit bei Krängung).`,
    ref: `Segelkunde`
  },
  {
    id: 322, cat: `segel`,
    q: `Was wird als Holebug beim Segeln bezeichnet?`,
    opts: [`Der Kurs beim Kreuzen, auf dem sich die Jacht dem Ziel nähert`, `Der Kurs beim Kreuzen, mit dem Höhe gewonnen wird, ohne sich dem Ziel zu nähern`, `Die kürzeste Verbindung zwischen Start und Ziel`, `Der Kurs, bei dem direkt auf das Ziel zugefahren werden kann`],
    correct: 1,
    exp: `Holebug: Kurs beim Kreuzen, gewinnt Höhe ohne dem Ziel näherzukommen.`,
    ref: `Segelkunde`
  },
  {
    id: 323, cat: `segel`,
    q: `Welchen Vorteil hat ein Saildrive gegenüber einer starren Welle?`,
    opts: [`Es reichen Maschinen mit geringer Antriebsleistung aus, da der Antrieb wesentlich effizienter ist.`, `Weniger Radeffekt, da sich der Antrieb in Längsrichtung der Jacht gesehen nahe der Schiffsmitte befindet`, `Mehr Radeffekt, da sich der Antrieb in Längsrichtung der Jacht gesehen nahe des Hecks befindet`, `Der Antrieb kann mit einer höheren Antriebsleistung belastet werden`],
    correct: 1,
    exp: `Saildrive: weniger Radeffekt, weil Antrieb nahe Schiffsmitte.`,
    ref: `Motoren`
  },
  {
    id: 324, cat: `segel`,
    q: `Sie legen längsseits unter Segel an, welche Leine sollten sie zuerst legen?`,
    opts: [`Eine Vorspring`, `Eine Achterspring`, `Eine Vorleine`, `Eine vordere Brustleine`],
    correct: 0,
    exp: `Längsseits unter Segel: Vorspring zuerst.`,
    ref: `Segelmanöver`
  },
  {
    id: 325, cat: `segel`,
    q: `Wie reffen Sie ein Mast Rollgroßsegel aus?`,
    opts: [`Reffleine fieren und Unterliekstrecker anholen, bis das Unterliek des Segels durchgesetzt ist`, `Großfall anholen und Reffbändsel lösen, bis das Vorliek des Segels durchgesetzt ist`, `Großfall fieren und Reffbändsel lösen, bis das Vorliek des Segels durchgesetzt ist`, `Reffleine anholen und Unterliekstrecker fieren, bis das Unterliek des Segels durchgesetzt ist`],
    correct: 0,
    exp: `Mast-Rollgroß ausreffen: Reffleine fieren, Unterliekstrecker anholen.`,
    ref: `Segelkunde`
  },
  {
    id: 326, cat: `segel`,
    q: `Was ist ein Vorschotholepunkt?`,
    opts: [`Der Punkt auf der Jacht, an dem das Vorsegel am besten angeholt werden kann`, `Der Punkt auf der Jacht, an dem die Vorschoten von der Mannschaft geholt und gefiert werden`, `Ein verstellbarer Angriffspunkt der Vorschot zum besseren Trimmen des Vorsegels`, `Der Teil der Vorschot, die mit dem Vorsegel verbunden ist, damit dieses geholt und gefiert werden kann`],
    correct: 2,
    exp: `Vorschot-Holepunkt = verstellbarer Angriffspunkt zum Trimmen des Vorsegels.`,
    ref: `Segelkunde`
  },
  {
    id: 327, cat: `segel`,
    q: `Wie trimmen Sie das Großsegel bei Kurs raumer Wind?`,
    opts: [`Großschot soweit fieren, dass das Großsegel leicht killt`, `Großschot soweit fieren, dass das Großsegel gerade nicht killt`, `Großschot so weit wie möglich auffieren`, `Großschot so dicht wie nur möglich holen`],
    correct: 1,
    exp: `Raumer Wind: Großschot so weit fieren, dass Segel gerade nicht killt.`,
    ref: `Segeltrimm`
  },
  {
    id: 328, cat: `segel`,
    q: `Was bedeutet es, wenn die Trimmfäden im Vorsegel auf der Leeseite des Segels nach oben wehen?`,
    opts: [`Die Trimmfäden spielen nur bei Regatten eine Rolle`, `Das Segel ist zu weit gefiert`, `Der Kurs zum Wind ist etwas zu hart am Wind, es muss noch etwas abgefallen werden`, `Das Segel ist zu weit angeholt`],
    correct: 3,
    exp: `Trimmfäden auf Lee nach oben: Segel zu weit angeholt.`,
    ref: `Segeltrimm`
  },
  {
    id: 329, cat: `segel`,
    q: `Wie fällt der scheinbare Wind auf Kurs am Wind ein?`,
    opts: [`Achterlicher und schwächer als der wahre Wind`, `Vorlicher und schwächer als der wahre Wind`, `Achterlicher und stärker als der wahre Wind`, `Vorlicher und stärker als der wahre Wind`],
    correct: 3,
    exp: `Am Wind: scheinbarer Wind vorlicher und stärker als wahrer Wind.`,
    ref: `Segel- und Bootskunde B2`
  },
  {
    id: 330, cat: `segel`,
    q: `Wie wird eine Rollgenua gesetzt?`,
    opts: [`Reffleine anholen, Genuaschot am gewünschten Bug fieren`, `Reffleine fieren, Genuaschot am gewünschten Bug anholen`, `Reffleine fieren, Genuafall am gewünschten Bug anholen`, `Reffleine anholen, Genuafall am gewünschten Bug fieren`],
    correct: 1,
    exp: `Rollgenua setzen: Reffleine fieren, Genuaschot anholen.`,
    ref: `Segelkunde`
  },
  {
    id: 331, cat: `segel`,
    q: `Was versteht man unter dem Begriff luvgierig?`,
    opts: [`Wenn das Boot nach Luv gesteuert wird`, `Wenn das Boot selbstständig nach Lee dreht`, `Wenn das Boot nach Lee gesteuert wird`, `Wenn das Boot selbstständig nach Luv dreht`],
    correct: 3,
    exp: `Luvgierig: Boot dreht selbstständig nach Luv.`,
    ref: `Segel- und Bootskunde B4`
  },
  {
    id: 332, cat: `segel`,
    q: `Was bedeutet das Kommando Ree?`,
    opts: [`Eine Anweisung an den Rudergänger, den Bug des Schiffes durch den Wind zu drehen`, `Eine Anweisung an den Vorschoter, das Vorsegel auf den anderen Bug zu holen`, `Der Hinweis des Schiffsführers, dass der Bug des Schiffes gerade durch den Wind dreht`, `Eine Anweisung an den Rudergänger, das Heck des Schiffes durch den Wind zu drehen`],
    correct: 0,
    exp: `Ree = Anweisung an Rudergänger, Bug durch den Wind zu drehen (Wende).`,
    ref: `Segelmanöver`
  },
  {
    id: 333, cat: `segel`,
    q: `Wie wird ein Lattengroß geborgen?`,
    opts: [`Großfall fieren und das Großsegel sorgfältig auf den Baum falten`, `Großfall fieren und Reffleine anholen, bis das Segel um den Baum gewickelt ist`, `Unterliekstrecker fieren und Reffleine anholen, bis das Großsegel in den Baum gerollt ist`, `Großfall anholen und das Großsegel sorgfältig auf den Baum auftuchen`],
    correct: 0,
    exp: `Lattengroß geborgen: Großfall fieren, sorgfältig auf Baum falten.`,
    ref: `Segelkunde`
  },
  {
    id: 334, cat: `segel`,
    q: `Wozu dient der Traveller?`,
    opts: [`Wird nur für den Spinnaker verwendet`, `Zum Einstellen der Vorspannung des Achterstags`, `Zum besseren Trimmen des Vorsegels`, `Zum besseren Trimmen des Großsegels`],
    correct: 3,
    exp: `Traveller dient zum besseren Trimmen des Großsegels.`,
    ref: `Segeltrimm`
  },
  {
    id: 335, cat: `segel`,
    q: `Welche Art zum Reffen eines Großsegels kennen Sie?`,
    opts: [`Lattenreff`, `Drehreff`, `Bindereff`, `Verzurrreff`],
    correct: 2,
    exp: `Reffarten: Lattenreff, Drehreff, Bindereff.`,
    ref: `Segelkunde`
  },
  {
    id: 336, cat: `segel`,
    q: `Welche Eingenschaften hat ein gewichtsstabiles Boot?`,
    opts: [`Es ist nicht luvgierig`, `Es kann nicht kentern`, `Es ist nicht leegierig`, `Es kann nicht sinken`],
    correct: 1,
    exp: `Gewichtsstabiles Boot: kann nicht kentern (Ballastkiel richtet auf).`,
    ref: `Segel- und Bootskunde B1`
  },
  {
    id: 337, cat: `segel`,
    q: `Was bedeutet der Begriff Kutter getakelt?`,
    opts: [`Die Jacht ist mit höchstens einem Mast ausgerüstet`, `Die Jacht ist mit mindestens zwei Masten ausgerüstet`, `Die Jacht ist mit maximal einem Vorsegel getakelt`, `Die Jacht ist mit mindestens zwei Vorsegeln getakelt`],
    correct: 3,
    exp: `Kutter: mindestens zwei Vorsegel.`,
    ref: `Yachttypen`
  },
  {
    id: 338, cat: `segel`,
    q: `Welche Antriebsart ist hier abgebildet?`,
    opts: [`Ein Saildrive`, `Ein Jettrieb`, `Ein Z-Trieb`, `Ein Wellenantrieb`],
    correct: 0,
    exp: `Saildrive - typisches Gehäuse direkt unter dem Rumpf.`,
    ref: `Motoren`
  },
  {
    id: 339, cat: `segel`,
    q: `Welche Sofortmaßnahmen sind unter anderem sinnvoll bei einem Mastbruch?`,
    opts: [`Versuchen, das Durchkentern zu verhindern`, `Versuchen, das Boot durchkentern zu lassen und beim Boot auf Hilfe warten`, `Versuchen, die gebrochenen Teile des Mastes an Deck zu sichern`, `Sofort das Boot verlassen und ans Ufer schwimmen`],
    correct: 2,
    exp: `Mastbruch: gebrochene Teile an Deck sichern.`,
    ref: `Sicherheit`
  },
  {
    id: 340, cat: `segel`,
    q: `Wie trimmen Sie das Großsegel bei Kurs am Wind?`,
    opts: [`Großschot soweit anholen, dass das Großsegel nicht killt`, `Großschot so weit wie möglich auffieren`, `Großschot soweit fieren, dass das Großsegel leicht killt`, `Großschot so dicht wie nur möglich holen`],
    correct: 0,
    exp: `Am Wind: Großschot so weit anholen, dass das Großsegel nicht killt.`,
    ref: `Segeltrimm`
  },
  {
    id: 341, cat: `segel`,
    q: `Was ist das laufende Gut?`,
    opts: [`Alle Leinen in der Takelage, die nicht zum Abstützen des Mastes dienen`, `Wanten und Stage`, `Alle Leinen in der Takelage, die zur Abstützung des Mastes dienen`, `Alle Leinen an Bord, die durch Blöcke laufen`],
    correct: 0,
    exp: `Laufendes Gut = alle Leinen, die nicht zum Abstützen des Mastes dienen.`,
    ref: `Rigg`
  },
  {
    id: 342, cat: `segel`,
    q: `Wie steuern Sie unter Segel in Hinblick auf den Wind einen Ankerplatz an?`,
    opts: [`Immer vor dem Wind`, `Immer mit Wind von der Seite`, `Immer gegen den Wind`, `Immer mit leeseitigem Wind`],
    correct: 2,
    exp: `Unter Segel gegen den Wind zum Ankerplatz.`,
    ref: `Segelmanöver`
  },
  {
    id: 343, cat: `segel`,
    q: `Wie reffen sie bei einem Bindereffsystem aus?`,
    opts: [`Reffbändsel lösen und das Großfall anholen, bis das Vorliek des Großsegels durchgesetzt ist`, `Reffleine fieren und Unterliekstrecker anholen, bis das Unterliek des Segels durchgesetzt ist`, `Reffleine anholen und Unterliekstrecker fieren, bis das Unterliek des Segels durchgesetzt ist`, `Reffbändsel lösen und Reffleine anholen, bis das Vorliek des Großsegels durchgesetzt ist`],
    correct: 0,
    exp: `Bindereff ausreffen: Reffbändsel lösen, Großfall anholen.`,
    ref: `Segelkunde`
  },
  {
    id: 344, cat: `segel`,
    q: `Welche Vorteile hat ein Bindereff System gegenüber einer Rollreffanlage bei einem Großsegel?`,
    opts: [`Mit Bindereffsystemen können Segel stufenlos gerefft werden`, `Bei Bindereffsystemen werden immer weniger Leinen verwendet als bei Rollreffsystemen`, `Bindereffsysteme sind technisch weniger aufwendig und damit weniger fehleranfällig`, `Bindereffsysteme sind leichter zu handhaben`],
    correct: 2,
    exp: `Bindereff-Vorteil: technisch weniger aufwendig, weniger fehleranfällig.`,
    ref: `Segelkunde`
  },
  {
    id: 345, cat: `segel`,
    q: `Womit wird das Vorsegel unter anderem auf den korrekten Anstellwinkel eingestellt?`,
    opts: [`Mit dem Vorliekstrecker`, `Mit den Vorschoten`, `Mit dem Unterliekstrecker`, `Mit der Großschot`],
    correct: 1,
    exp: `Vorsegel-Anstellwinkel: mit den Vorschoten einstellen.`,
    ref: `Segeltrimm`
  },
  {
    id: 346, cat: `segel`,
    q: `Was bewirkt ein weit nach hinten eingestellter Vorschot-Holepunkt?`,
    opts: [`Das Achterliek des Vorsegels wird stark, das Unterliek schwach durchgesetzt. Das Segel wird im oberen Drittel flach, im unteren eher bauchig`, `Das Achterliek des Vorsegels wird schwach, das Unterliek stark durchgesetzt. Das Segel wird im oberen Drittel flach, im unteren eher bauchig`, `Das Achterliek des Vorsegels wird schwach, das Unterliek stark durchgesetzt. Das Segel wird im oberen Drittel bauchig, im unteren eher flach`, `Das Achterliek des Vorsegels wird stark, das Unterliek schwach durchgesetzt. Das Segel wird im oberen Drittel bauchig, im unteren eher flach`],
    correct: 2,
    exp: `Holepunkt hinten: Achterliek schwach, Unterliek stark - oben bauchig, unten flach.`,
    ref: `Segeltrimm`
  },
  {
    id: 347, cat: `segel`,
    q: `Was tun Sie auf einer Segeljacht mit Hilfsmaschine unter anderem, wenn eine Person über Bord geht während Sie unter Segel fahren?`,
    opts: [`Zur Unterstützung des unter Segel gefahrenen Manövers die Maschine starten`, `Auf keinen Fall die Maschine starten, da die Person durch den Propeller gefährdet werden könnte`, `Maschine starten und mit Retourgang zur über Bord gegangenen Person zurückfahren`, `Die Maschine starten, damit genügend Strom für die Rettungssysteme bereit steht, aber auf keinen Fall einen Gang einlegen.`],
    correct: 0,
    exp: `PoB unter Segel: Maschine zur Unterstützung starten.`,
    ref: `Sicherheit`
  },
  {
    id: 348, cat: `segel`,
    q: `Wie setzt sich der scheinbare Wind zusammen?`,
    opts: [`Aus wahrem Wind und Fahrtwind`, `Aus Fahrtwind und relativem Wind`, `Aus wahrem Wind und relativem Wind`, `Aus Land- und Seewind`],
    correct: 0,
    exp: `Scheinbarer Wind = wahrer Wind + Fahrtwind.`,
    ref: `Segel- und Bootskunde B2`
  },
  {
    id: 349, cat: `segel`,
    q: `Wie entsteht die Kraft im Segel, die ein Segelboot mit Schratsegel antreibt?`,
    opts: [`Durch unterschiedliche Strömungsgeschwindigkeiten des Windes entlang des Segels, in Luv schneller, in Lee lansamer, entsteht Auftrieb`, `Durch unterschiedliche Strömungsgeschwindigkeiten des Windes entlang des Segels, in Luv langsamer, in Lee schneller, entsteht Auftrieb`, `Durch exakt gleiche Strömungsgeschwindigkeiten des Windes entlang des Segels entsteht Auftrieb`, `Durch ausgedehnte Turbulenzen auf der Leeseite entsteht ein Druck auf der Luvseite des Segels, wodurch die Jacht angetrieben wird`],
    correct: 1,
    exp: `Bernoulli: in Lee schneller, in Luv langsamer - Auftrieb.`,
    ref: `Segel- und Bootskunde B3`
  },
  {
    id: 350, cat: `segel`,
    q: `Wie legen Sie unter Segel in Hinblick auf den Wind an einer Boje an?`,
    opts: [`Immer mit Seitenwind`, `Immer mit leeseitigem Wind`, `Immer mit dem Wind`, `Immer gegen den Wind`],
    correct: 3,
    exp: `Unter Segel immer gegen den Wind an der Boje anlegen.`,
    ref: `Segelmanöver`
  },
  {
    id: 351, cat: `segel`,
    q: `Wie heißt der mit dem Pfeil gekenntzeichnete Gegenstand?`,
    opts: [`Unterliekspanner`, `Unterliekstrecker`, `Vorliekstrecker`, `Kantenspanner`],
    correct: 1,
    exp: `Unterliekstrecker - spannt das Unterliek eines Segels.`,
    ref: `Rigg`
  },
  {
    id: 352, cat: `segel`,
    q: `Wie wird ein Mast Rollgroßsegel geborgen?`,
    opts: [`Großfall anholen und das Segel sorgfältig auf den Baum falten`, `Großfall fieren, Reffleine anholen bis das Segel in den Baum gerollt ist`, `Unterliekstrecker fieren und Reffleine anholen, bis das Segel in den Mast gerollt ist`, `Großfall fieren und das Segel sorgfältig auf den Baum falten`],
    correct: 2,
    exp: `Mast-Rollgroß bergen: Unterliekstrecker fieren, Reffleine anholen.`,
    ref: `Segelkunde`
  },
  {
    id: 353, cat: `segel`,
    q: `Wie funktioniert das Bindereff?`,
    opts: [`Schoten leicht fieren. Durch Anholen der Reffleine wird die gewünschte Segelfläche eingerollt. Danach Reffleine belegen`, `Das Großfall wird gefiert und das restliche Segel um den Baum gewickelt. Anschließend das Großfall wieder durchsetzen`, `Das Großfall fieren, bis die gewünschte Reihe von Reffkauschen zum Baum gekommen ist. Danach mit Reffbändsel am Baum anbinden, das Großfall wieder durchsetzen`, `Das Fockfall wird gefiert und das überschüssige Segel an der Reling festgebunden. Anschließend wird das Fockfall wieder durchgesetzt`],
    correct: 2,
    exp: `Bindereff: Großfall fieren bis Reffkauschen, mit Reffbändsel am Baum anbinden.`,
    ref: `Segelkunde`
  },
  {
    id: 354, cat: `segel`,
    q: `Wie wird ein Mast-Rollgroßsegel gesetzt?`,
    opts: [`Reffleine, falls vorhanden, fieren, Großfall anholen, bis die gewünschte Segelfläche gesetzt ist`, `Reffleine, falls vorhanden, fieren, Unterliekstrecker anholen, bis die gewünschte Segelfläche gesetzt ist`, `Reffleine, falls vorhanden, anholen, Unterliekstrecker fieren, bis die gewünschte Segelfläche gesetzt ist`, `Reffleine, falls vorhanden, anholen, Großfall fieren, bis die gewünschte Segelfläche gesetzt ist`],
    correct: 1,
    exp: `Mast-Rollgroß setzen: Reffleine fieren, Unterliekstrecker anholen.`,
    ref: `Segelkunde`
  },
  {
    id: 355, cat: `segel`,
    q: `Was ist eine Slup?`,
    opts: [`Ein Segelboot mit einem Mast, einem Vorsegel und einem Großsegel`, `Ein Segelboot mit einem Mast, mehr als einem Vorsegel und einem Großsegel`, `Ein Segelboot mit zwei Masten, wobei der vordere Mast höher als der hintere ist`, `Ein Segelboot mit zwei Masten, wobei der hinter Mast höher als der vordere ist`],
    correct: 0,
    exp: `Slup = 1 Mast, 1 Vorsegel, 1 Großsegel.`,
    ref: `Yachttypen`
  },
  {
    id: 356, cat: `segel`,
    q: `Was versteht man unter dem Begriff formstabil?`,
    opts: [`Die Tendenz des Bootes, sich bei Krängung wieder aufzurichten wird durch die Form der Segel erreicht`, `Die Tendenz des Bootes, sich bei Krängung wieder aufzurichten wird durch ein Ballastgewicht am Kiel erreicht`, `Die Segel sind aufgrund ihrer Form stabil`, `Die Tendenz des Bootes, sich bei Krängung wieder aufzurichten wird durch die Form des Rumpfes erreicht`],
    correct: 3,
    exp: `Formstabil: Tendenz durch Rumpfform zur Aufrichtung.`,
    ref: `Segel- und Bootskunde B1`
  },
  {
    id: 357, cat: `segel`,
    q: `Was ist der Lazy Bag?`,
    opts: [`Ein am Baum befestigter Segelsack, in den das Großsegel gefaltet wird, wenn es nicht benötigt wird`, `Ein Segelsack, in dem die Segel im Segelstauraum gelagert werden`, `Ein am Mast befestigter Segelsack, in den das Großsegel gefaltet wird, wenn es nicht benötigt wird`, `Eine Vorrichtung, die das Segelsetzen bei einem Rollreff System erleichtern soll`],
    correct: 0,
    exp: `Lazy Bag = Segelsack am Baum zum Auffangen des Großsegels.`,
    ref: `Rigg`
  },
  {
    id: 358, cat: `segel`,
    q: `Wie ist die Segelstellung beim Beiliegen?`,
    opts: [`Das Vorsegel wird dicht genommen, das Großsegel wird back gehalten`, `Beide Segel, sowohl Vorsegel als auch Großsegel werden dicht genommen`, `Beide Segel, sowohl Vorsegel als auch Großsegel werden back gehalten`, `Das Vorsegel wird back gehalten, das Großsegel dicht genommen.`],
    correct: 3,
    exp: `Beiliegen: Vorsegel back, Großsegel dicht.`,
    ref: `Segelmanöver`
  },
  {
    id: 359, cat: `segel`,
    q: `Wie wird ein Baum-Rollgroßsegel gesetzt?`,
    opts: [`Reffleine, falls vorhanden, anholen, Unterliekstrecker fieren, bis die gewünschte Segelfläche gesetzt ist`, `Reffleine, falls vorhanden, fieren, Großfall anholen, bis die gewünschte Segelfläche gesetzt ist`, `Reffleine, falls vorhanden, fieren, Großschot anholen, bis die gewünschte Segelfläche gesetzt ist`, `Reffleine, falls vorhanden, fieren, Unterliekstrecker anholen, bis die gewünschte Segelfläche gesetzt ist`],
    correct: 1,
    exp: `Baum-Rollgroß setzen: Reffleine fieren, Großfall anholen.`,
    ref: `Segelkunde`
  },
  {
    id: 360, cat: `segel`,
    q: `Auf welchen Kursen zum Wind entsteht Auftrieb im Segel?`,
    opts: [`Auf Kurs vor dem Wind`, `Auf allen Kursen kann Auftrieb entstehen, außer auf Kurs vor dem Wind`, `Auf allen Kursen kann Auftrieb entstehen, außer auf Kurs halber Wind`, `Auf allen Kursen kann Auftrieb entstehen, außer auf Kurs am Wind`],
    correct: 1,
    exp: `Auftrieb entsteht auf allen Kursen, außer vor dem Wind.`,
    ref: `Segel- und Bootskunde B3`
  },
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function SegelscheinQuiz() {
  const [mode, setMode] = useState("menu");
  const [selectedCat, setSelectedCat] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [limit, setLimit] = useState(null);
  const [isTest, setIsTest] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [reviewIdx, setReviewIdx] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef(null);
  const [flagged, setFlagged] = useState(new Set());
  const [progress, setProgress] = useState({});

  // Load flagged questions and progress from localStorage on mount
  useEffect(() => {
    try {
      const r1 = localStorage.getItem("flagged-questions");
      if (r1) setFlagged(new Set(JSON.parse(r1)));
    } catch (e) {}
    try {
      const r2 = localStorage.getItem("quiz-progress");
      if (r2) setProgress(JSON.parse(r2));
    } catch (e) {}
  }, []);

  const saveFlagged = useCallback((newSet) => {
    try { localStorage.setItem("flagged-questions", JSON.stringify([...newSet])); } catch (e) {}
  }, []);

  const saveProgress = useCallback((newProgress) => {
    try { localStorage.setItem("quiz-progress", JSON.stringify(newProgress)); } catch (e) {}
  }, []);

  const toggleFlag = useCallback((qId) => {
    setFlagged(prev => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId); else next.add(qId);
      saveFlagged(next);
      return next;
    });
  }, [saveFlagged]);

  // Record that a question was answered (for progress tracking)
  const recordProgress = useCallback((qId, correct) => {
    setProgress(prev => {
      const next = { ...prev, [qId]: { correct, at: Date.now() } };
      saveProgress(next);
      return next;
    });
  }, [saveProgress]);

  useEffect(() => {
    if (chatEndRef.current) chatEndRef.current.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, chatLoading]);

  const startQuiz = (cat, numLimit, testMode = false) => {
    let pool;
    if (cat === "flagged") {
      pool = QUESTIONS.filter(q => flagged.has(q.id));
    } else if (cat) {
      pool = QUESTIONS.filter(q => q.cat === cat);
    } else {
      pool = QUESTIONS;
    }
    if (pool.length === 0) return;
    if (testMode) {
      pool = shuffle(pool);
      if (numLimit && numLimit < pool.length) pool = pool.slice(0, numLimit);
    } else {
      pool = [...pool].sort((a, b) => a.id - b.id);
    }
    setQuestions(pool);
    setCurrentIdx(0); setSelected(null); setShowResult(false);
    setScore(0); setAnswered(0);
    setSelectedCat(cat); setLimit(numLimit);
    setIsTest(testMode);
    setUserAnswers([]);
    setReviewIdx(null);
    setChatOpen(false); setChatMessages([]); setChatInput("");
    setMode("quiz");
  };

  const handleAnswer = (idx) => {
    if (showResult) return;
    const cur = questions[currentIdx];
    const isCorrect = idx === cur.correct;
    setUserAnswers(prev => [...prev, { qIdx: currentIdx, chosen: idx, correct: isCorrect }]);
    setAnswered(a => a + 1);
    if (isCorrect) setScore(s => s + 1);
    recordProgress(cur.id, isCorrect);
    if (isTest) {
      if (currentIdx + 1 >= questions.length) {
        setMode("results");
      } else {
        setCurrentIdx(i => i + 1);
        setSelected(null);
      }
    } else {
      setSelected(idx); setShowResult(true);
    }
  };

  const quickPrompt = (text) => { sendChatMessage(text); };

  const nextQuestion = () => {
    if (currentIdx + 1 >= questions.length) { setMode("results"); return; }
    setCurrentIdx(i => i + 1);
    setSelected(null); setShowResult(false);
    setChatOpen(false); setChatMessages([]); setChatInput("");
  };

  const sendChatMessage = async (text) => {
    const userMsg = text.trim();
    if (!userMsg || chatLoading) return;
    const cur = questions[currentIdx];
    const letters = ["A", "B", "C", "D"];
    const newMessages = [...chatMessages, { role: "user", content: userMsg }];
    setChatMessages(newMessages);
    setChatInput("");
    setChatLoading(true);

    const systemPrompt = `Du bist ein erfahrener Segellehrer und hilfst bei der Vorbereitung auf den österreichischen Segelschein FB2 (Fahrtbereich 2, bis 20 Seemeilen Küstenabstand). Der/die Lernende ist gerade bei einer konkreten Prüfungsfrage und stellt Nachfragen. Antworte präzise, fachlich korrekt, auf Deutsch, und freundlich. Sprich die lernende Person mit "du" an (nicht "Sie"). Nutze seemännische Fachbegriffe, erklär sie aber wenn nötig. Halte dich kurz (2-6 Sätze) außer wenn ausführlicher erklärt werden soll. Keine Floskeln.

KONTEXT - aktuelle Prüfungsfrage:
Frage ${cur.id} (${cur.cat}): ${cur.q}
A) ${cur.opts[0]}
B) ${cur.opts[1]}
C) ${cur.opts[2]}
D) ${cur.opts[3]}
Richtige Antwort: ${letters[cur.correct]}) ${cur.opts[cur.correct]}
${selected !== null && selected !== cur.correct ? `Der/die Lernende hat ${letters[selected]} angeklickt (falsch).` : selected === cur.correct ? `Der/die Lernende hat richtig geantwortet.` : ""}
Kurzerklärung im Quiz: ${cur.exp}`;

    try {
      const apiMessages = newMessages.map(m => ({ role: m.role, content: m.content }));
      const password = sessionStorage.getItem("demo-password") || "";
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-demo-password": password,
        },
        body: JSON.stringify({
          system: systemPrompt,
          messages: apiMessages,
        }),
      });
      if (response.status === 401) {
        setChatMessages([...newMessages, { role: "assistant", content: "Sitzung abgelaufen. Bitte Seite neu laden und Passwort erneut eingeben." }]);
        return;
      }
      if (response.status === 429) {
        setChatMessages([...newMessages, { role: "assistant", content: "Du hast das stündliche Anfrage-Limit für die Demo erreicht. Probier es in einer Stunde nochmal." }]);
        return;
      }
      if (!response.ok) {
        setChatMessages([...newMessages, { role: "assistant", content: "Es gab einen Fehler bei der Verbindung. Versuch es gleich nochmal." }]);
        return;
      }
      const data = await response.json();
      const reply = (data.reply || "").trim() || "Entschuldige, ich konnte keine Antwort erzeugen.";
      setChatMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch (err) {
      setChatMessages([...newMessages, { role: "assistant", content: "Es gab einen Fehler bei der Verbindung. Versuch es gleich nochmal." }]);
    } finally {
      setChatLoading(false);
    }
  };

  const cur = questions[currentIdx];
  const pct = answered > 0 ? Math.round((score / answered) * 100) : 0;
  const letters = ["A", "B", "C", "D"];
  const bg = "linear-gradient(160deg, #0a1628 0%, #0f2847 40%, #163a5f 70%, #1a4a6e 100%)";
  const base = { minHeight: "100vh", background: bg, fontFamily: "'Segoe UI', system-ui, sans-serif", color: "#e8f0f8", padding: "24px 16px" };

  if (mode === "menu") {
    return (
      <div style={base}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div style={{ fontSize: 56, marginBottom: 8 }}>⛵</div>
            <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0, background: "linear-gradient(135deg, #60b0f0, #a0d8ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "-0.5px" }}>
              Segelschein FB2
            </h1>
            <p style={{ color: "#7eaacf", fontSize: 14, margin: "8px 0 0" }}>Alle {QUESTIONS.length} Prüfungsfragen</p>
          </div>

          {(() => {
            const totalDone = QUESTIONS.filter(q => progress[q.id]).length;
            const totalCorrect = QUESTIONS.filter(q => progress[q.id]?.correct).length;
            const totalPct = totalDone > 0 ? Math.round((totalDone / QUESTIONS.length) * 100) : 0;
            if (totalDone === 0) return null;
            return (
              <div style={{ padding: "14px 16px", background: "rgba(96,176,240,0.08)", border: "1px solid rgba(96,176,240,0.15)", borderRadius: 12, marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <span style={{ fontSize: 13, color: "#7eaacf", fontWeight: 600 }}>Lernfortschritt</span>
                  <span style={{ fontSize: 13, color: "#60b0f0", fontWeight: 700 }}>{totalCorrect} / {QUESTIONS.length} richtig ({totalPct}%)</span>
                </div>
                <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ height: "100%", borderRadius: 3, background: totalPct === 100 ? "#27ae60" : "linear-gradient(90deg, #2980b9, #60b0f0)", width: `${totalPct}%`, transition: "width 0.4s ease" }} />
                </div>
                <button onClick={() => { if (confirm("Fortschritt wirklich zurücksetzen? Markierte Fragen bleiben erhalten.")) { setProgress({}); try { localStorage.removeItem("quiz-progress"); } catch(e) {} } }} style={{ marginTop: 8, background: "none", border: "none", color: "#5a6a7a", fontSize: 11, cursor: "pointer", padding: 0 }}>
                  Fortschritt zurücksetzen
                </button>
              </div>
            );
          })()}

          <p style={{ fontSize: 13, color: "#5a8ab5", margin: "20px 0 10px", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Übungsmodus</p>
          <p style={{ fontSize: 12, color: "#5a8ab5", margin: "0 0 10px", fontStyle: "italic" }}>Fragen in Reihenfolge · Sofort-Feedback + Erklärung</p>

          <button onClick={() => startQuiz(null, null, false)} style={{ width: "100%", padding: "14px 18px", marginBottom: 16, background: "linear-gradient(135deg, #2980b9, #3498db)", border: "none", borderRadius: 12, cursor: "pointer", color: "#fff", fontSize: 15, fontWeight: 700, textAlign: "left", display: "flex", alignItems: "center", gap: 12, boxShadow: "0 4px 16px rgba(41,128,185,0.3)" }}>
            <span style={{ fontSize: 22 }}>📚</span>
            <span style={{ flex: 1 }}>Alle {QUESTIONS.length} Fragen üben (Frage 1 – {QUESTIONS.length})</span>
          </button>

          <p style={{ fontSize: 13, color: "#f39c12", margin: "20px 0 10px", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>📝 Testmodus</p>
          <p style={{ fontSize: 12, color: "#8a7a5a", margin: "0 0 10px", fontStyle: "italic" }}>Fragen zufällig gemischt · Auswertung erst am Ende</p>

          <button onClick={() => startQuiz(null, 20, true)} style={{ width: "100%", padding: "14px 18px", marginBottom: 8, background: "rgba(243,156,18,0.15)", border: "1px solid rgba(243,156,18,0.4)", borderRadius: 12, cursor: "pointer", color: "#f5d090", fontSize: 15, fontWeight: 600, textAlign: "left", display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 22 }}>📋</span>
            <span style={{ flex: 1 }}>Kurztest (20 Fragen)</span>
          </button>

          <button onClick={() => startQuiz(null, 50, true)} style={{ width: "100%", padding: "14px 18px", marginBottom: 8, background: "linear-gradient(135deg, #d68910, #f39c12)", border: "none", borderRadius: 12, cursor: "pointer", color: "#fff", fontSize: 15, fontWeight: 700, textAlign: "left", display: "flex", alignItems: "center", gap: 12, boxShadow: "0 4px 16px rgba(243,156,18,0.3)" }}>
            <span style={{ fontSize: 22 }}>🎓</span>
            <span style={{ flex: 1 }}>Prüfungssimulation (50 Fragen)</span>
          </button>

          <button onClick={() => startQuiz(null, 100, true)} style={{ width: "100%", padding: "14px 18px", marginBottom: 16, background: "rgba(243,156,18,0.08)", border: "1px solid rgba(243,156,18,0.25)", borderRadius: 12, cursor: "pointer", color: "#e0c080", fontSize: 15, fontWeight: 600, textAlign: "left", display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 22 }}>💪</span>
            <span style={{ flex: 1 }}>Großer Test (100 Fragen)</span>
          </button>

          <p style={{ fontSize: 13, color: "#5a8ab5", margin: "20px 0 10px", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Nach Kategorie üben</p>

          {flagged.size > 0 && (
            <button onClick={() => startQuiz("flagged", null, false)} style={{ width: "100%", padding: "12px 16px", marginBottom: 10, background: "rgba(231,76,60,0.08)", border: "1px solid rgba(231,76,60,0.25)", borderRadius: 10, cursor: "pointer", color: "#f0a0a0", fontSize: 14, fontWeight: 600, textAlign: "left", display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 20 }}>🚩</span>
              <span style={{ flex: 1 }}>Markierte Fragen</span>
              <span style={{ fontSize: 12, color: "#e07070", fontWeight: 700 }}>{flagged.size}</span>
            </button>
          )}

          {Object.entries(CATEGORIES).map(([key, label]) => {
            const catQs = QUESTIONS.filter(q => q.cat === key);
            const count = catQs.length;
            if (count === 0) return null;
            const done = catQs.filter(q => progress[q.id]).length;
            const correct = catQs.filter(q => progress[q.id]?.correct).length;
            const pctDone = count > 0 ? Math.round((done / count) * 100) : 0;
            return (
              <button key={key} onClick={() => startQuiz(key, null, false)} style={{ width: "100%", padding: "12px 16px", marginBottom: 6, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, cursor: "pointer", color: "#c8dff0", fontSize: 14, fontWeight: 500, textAlign: "left", display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, width: "100%" }}>
                  <span style={{ fontSize: 20 }}>{CAT_ICONS[key]}</span>
                  <span style={{ flex: 1 }}>{label}</span>
                  <span style={{ fontSize: 12, color: done > 0 ? (pctDone === 100 ? "#27ae60" : "#60b0f0") : "#5a8ab5", fontWeight: 600 }}>{done > 0 ? `${correct}/${count}` : count}</span>
                </div>
                {done > 0 && (
                  <div style={{ width: "calc(100% - 32px)", height: 3, background: "rgba(255,255,255,0.06)", borderRadius: 2, marginLeft: 32 }}>
                    <div style={{ height: "100%", borderRadius: 2, background: pctDone === 100 ? "#27ae60" : "linear-gradient(90deg, #2980b9, #60b0f0)", width: `${pctDone}%` }} />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (mode === "results") {
    const emoji = pct >= 80 ? "🎉" : pct >= 60 ? "👍" : "📚";
    const msg = pct >= 80 ? "Ausgezeichnet!" : pct >= 60 ? "Gut gemacht!" : "Weiter üben!";
    const wrong = userAnswers.filter(a => !a.correct);
    return (
      <div style={base}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 72, marginTop: 40 }}>{emoji}</div>
            <h2 style={{ fontSize: 28, fontWeight: 800, margin: "16px 0 8px" }}>{msg}</h2>
            {isTest && <div style={{ display: "inline-block", padding: "4px 12px", borderRadius: 20, background: "rgba(243,156,18,0.15)", border: "1px solid rgba(243,156,18,0.3)", fontSize: 12, color: "#f39c12", fontWeight: 600, marginBottom: 12 }}>📝 TESTERGEBNIS</div>}
            <p style={{ fontSize: 18, color: "#7eaacf", margin: "8px 0" }}>{score} von {answered} richtig ({pct}%)</p>
            <div style={{ margin: "24px auto", width: 200, height: 200, borderRadius: "50%", background: `conic-gradient(${pct >= 80 ? "#27ae60" : pct >= 60 ? "#f39c12" : "#e74c3c"} ${pct * 3.6}deg, rgba(255,255,255,0.08) 0deg)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 160, height: 160, borderRadius: "50%", background: "#0f2847", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <div style={{ fontSize: 42, fontWeight: 800 }}>{pct}%</div>
                <div style={{ fontSize: 12, color: "#7eaacf", marginTop: 4 }}>{score} / {answered}</div>
              </div>
            </div>

            {userAnswers.length > 0 && (
              <div style={{ display: "flex", gap: 8, justifyContent: "center", margin: "0 0 20px", flexWrap: "wrap" }}>
                <div style={{ padding: "8px 14px", background: "rgba(39,174,96,0.15)", border: "1px solid rgba(39,174,96,0.3)", borderRadius: 20, fontSize: 13, color: "#6ee7a0", fontWeight: 600 }}>
                  ✓ {score} richtig
                </div>
                <div style={{ padding: "8px 14px", background: "rgba(231,76,60,0.15)", border: "1px solid rgba(231,76,60,0.3)", borderRadius: 20, fontSize: 13, color: "#f0a0a0", fontWeight: 600 }}>
                  ✗ {wrong.length} falsch
                </div>
              </div>
            )}
          </div>

          {wrong.length > 0 && (
            <div style={{ marginTop: 24 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#f0a0a0", textTransform: "uppercase", letterSpacing: 1, margin: "0 0 12px" }}>
                Falsch beantwortet ({wrong.length})
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {wrong.map((a, i) => {
                  const q = questions[a.qIdx];
                  const letters = ["A", "B", "C", "D"];
                  return (
                    <button key={i} onClick={() => setReviewIdx(a.qIdx)} style={{ padding: "12px 14px", background: "rgba(231,76,60,0.08)", border: "1px solid rgba(231,76,60,0.2)", borderRadius: 10, cursor: "pointer", textAlign: "left", color: "#e8f0f8", display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ minWidth: 22, height: 22, borderRadius: 6, background: "rgba(231,76,60,0.3)", color: "#f0a0a0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{letters[a.chosen]}</span>
                      <span style={{ flex: 1, fontSize: 13, lineHeight: 1.4 }}>
                        <span style={{ color: "#7eaacf", fontWeight: 600 }}>Frage {q.id}: </span>
                        {q.q.length > 70 ? q.q.substring(0, 70) + "…" : q.q}
                      </span>
                      <span style={{ fontSize: 16, color: "#5a8ab5" }}>›</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {wrong.length === 0 && userAnswers.length > 0 && (
            <div style={{ marginTop: 24, padding: 24, background: "rgba(39,174,96,0.1)", border: "1px solid rgba(39,174,96,0.3)", borderRadius: 14, textAlign: "center" }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>🏆</div>
              <div style={{ fontSize: 16, color: "#6ee7a0", fontWeight: 700 }}>Perfekte Runde!</div>
              <div style={{ fontSize: 13, color: "#7eaacf", marginTop: 4 }}>Alle Fragen richtig beantwortet.</div>
            </div>
          )}

          {userAnswers.length > 0 && (
            <button onClick={() => setReviewIdx(0)} style={{ width: "100%", marginTop: 16, padding: "12px 16px", background: "rgba(96,176,240,0.1)", border: "1px solid rgba(96,176,240,0.25)", borderRadius: 12, cursor: "pointer", color: "#c8dff0", fontSize: 14, fontWeight: 600 }}>
              📋 Alle {userAnswers.length} Antworten durchgehen
            </button>
          )}

          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 24, flexWrap: "wrap" }}>
            <button onClick={() => setMode("menu")} style={{ padding: "14px 28px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 12, color: "#c8dff0", fontSize: 15, fontWeight: 600, cursor: "pointer" }}>Zurück zum Menü</button>
            <button onClick={() => startQuiz(selectedCat, limit, isTest)} style={{ padding: "14px 28px", background: "linear-gradient(135deg, #2980b9, #3498db)", border: "none", borderRadius: 12, color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer", boxShadow: "0 4px 20px rgba(41,128,185,0.35)" }}>Nochmal</button>
          </div>
        </div>

        {reviewIdx !== null && (() => {
          const q = questions[reviewIdx];
          const userAns = userAnswers.find(a => a.qIdx === reviewIdx);
          const letters = ["A", "B", "C", "D"];
          return (
            <div onClick={() => setReviewIdx(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)", display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 100, padding: 0 }}>
              <div onClick={(e) => e.stopPropagation()} style={{ background: "#0f2847", borderRadius: "16px 16px 0 0", maxWidth: 600, width: "100%", maxHeight: "90vh", overflowY: "auto", padding: "20px 20px 80px", borderTop: "1px solid rgba(96,176,240,0.2)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#5a8ab5" }}>Frage {reviewIdx + 1} / {questions.length}</div>
                  <button onClick={() => setReviewIdx(null)} style={{ background: "none", border: "none", color: "#7eaacf", fontSize: 24, cursor: "pointer", padding: 0, lineHeight: 1 }}>×</button>
                </div>

                <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "3px 10px", borderRadius: 20, background: "rgba(96,176,240,0.12)", fontSize: 11, color: "#60b0f0", fontWeight: 600, marginBottom: 12 }}>
                  {CAT_ICONS[q.cat]} {CATEGORIES[q.cat]}
                </div>

                <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 16 }}>
                  <h3 style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.4, margin: 0, color: "#fff", flex: 1 }}>
                    Frage {q.id}: {q.q}
                  </h3>
                  <button onClick={() => toggleFlag(q.id)} title={flagged.has(q.id) ? "Markierung entfernen" : "Frage markieren"} style={{ background: flagged.has(q.id) ? "rgba(224,112,112,0.15)" : "rgba(255,255,255,0.06)", border: flagged.has(q.id) ? "1px solid rgba(224,112,112,0.4)" : "1px solid rgba(255,255,255,0.12)", cursor: "pointer", fontSize: 12, padding: "4px 10px", borderRadius: 16, flexShrink: 0, display: "inline-flex", alignItems: "center", gap: 5, color: flagged.has(q.id) ? "#e07070" : "#8aa5bf", fontWeight: 600, transition: "all 0.2s" }}>
                    <span style={{ fontSize: 15 }}>{flagged.has(q.id) ? "🚩" : "🏳️"}</span> {flagged.has(q.id) ? "Markiert" : "Markieren"}
                  </button>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {q.opts.map((opt, i) => {
                    let optBg = "rgba(255,255,255,0.03)";
                    let border = "1px solid rgba(255,255,255,0.08)";
                    let textColor = "#8aa5bf";
                    let letterBg = "rgba(255,255,255,0.08)";
                    let letterColor = "#5a7a95";
                    if (i === q.correct) {
                      optBg = "rgba(39,174,96,0.15)"; border = "1px solid rgba(39,174,96,0.5)";
                      textColor = "#6ee7a0"; letterBg = "rgba(39,174,96,0.3)"; letterColor = "#6ee7a0";
                    } else if (userAns && i === userAns.chosen && i !== q.correct) {
                      optBg = "rgba(231,76,60,0.15)"; border = "1px solid rgba(231,76,60,0.5)";
                      textColor = "#f0a0a0"; letterBg = "rgba(231,76,60,0.3)"; letterColor = "#f0a0a0";
                    }
                    return (
                      <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 12px", background: optBg, border, borderRadius: 10, fontSize: 14, color: textColor, lineHeight: 1.45 }}>
                        <span style={{ minWidth: 26, height: 26, borderRadius: 7, background: letterBg, color: letterColor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{letters[i]}</span>
                        <span style={{ paddingTop: 4, flex: 1 }}>{opt}</span>
                        {i === q.correct && <span style={{ fontSize: 16, flexShrink: 0, paddingTop: 2 }}>✓</span>}
                        {userAns && i === userAns.chosen && i !== q.correct && <span style={{ fontSize: 16, flexShrink: 0, paddingTop: 2 }}>✗</span>}
                      </div>
                    );
                  })}
                </div>

                <div style={{ marginTop: 16, padding: 14, background: "rgba(96,176,240,0.08)", border: "1px solid rgba(96,176,240,0.2)", borderRadius: 12 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#60b0f0", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>💡 Erklärung</div>
                  <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: "#b8d4e8" }}>{q.exp}</p>
                  <div style={{ marginTop: 10, padding: "8px 12px", background: "rgba(255,255,255,0.05)", borderRadius: 8, fontSize: 11, color: "#5a8ab5", borderLeft: "3px solid rgba(96,176,240,0.4)" }}>
                    📖 <strong style={{ color: "#7eaacf" }}>Quelle:</strong> {q.ref}
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                  <button onClick={() => setReviewIdx(reviewIdx > 0 ? reviewIdx - 1 : questions.length - 1)} style={{ flex: 1, padding: "10px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#c8dff0", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>← Zurück</button>
                  <button onClick={() => setReviewIdx(reviewIdx + 1 < questions.length ? reviewIdx + 1 : 0)} style={{ flex: 1, padding: "10px", background: "rgba(96,176,240,0.14)", border: "1px solid rgba(96,176,240,0.3)", borderRadius: 10, color: "#c8dff0", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Weiter →</button>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    );
  }

  return (
    <div style={{ ...base, paddingBottom: 100 }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <button onClick={() => setMode("menu")} style={{ background: "none", border: "none", color: "#5a8ab5", fontSize: 14, cursor: "pointer", padding: "8px 0" }}>← Menü</button>
          <div style={{ fontSize: 13, color: "#5a8ab5", fontWeight: 600 }}>{currentIdx + 1} / {questions.length}</div>
          {isTest ? (
            <div style={{ padding: "3px 10px", borderRadius: 20, background: "rgba(243,156,18,0.15)", border: "1px solid rgba(243,156,18,0.3)", fontSize: 11, color: "#f39c12", fontWeight: 700, letterSpacing: 0.5 }}>
              TEST
            </div>
          ) : (
            <div style={{ fontSize: 13, fontWeight: 700, color: pct >= 70 ? "#27ae60" : pct >= 50 ? "#f39c12" : answered > 0 ? "#e74c3c" : "#5a8ab5" }}>
              {score}/{answered} {answered > 0 ? `(${pct}%)` : ""}
            </div>
          )}
        </div>

        <div style={{ height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 2, marginBottom: 24, overflow: "hidden" }}>
          <div style={{ height: "100%", borderRadius: 2, background: isTest ? "linear-gradient(90deg, #d68910, #f39c12)" : "linear-gradient(90deg, #2980b9, #60b0f0)", width: `${((currentIdx + (showResult || isTest ? 1 : 0)) / questions.length) * 100}%`, transition: "width 0.4s ease" }} />
        </div>

        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 12px", borderRadius: 20, background: "rgba(96,176,240,0.12)", fontSize: 12, color: "#60b0f0", fontWeight: 600, marginBottom: 16 }}>
          {CAT_ICONS[cur.cat] || "📁"} {CATEGORIES[cur.cat] || cur.cat}
        </div>

        <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 24 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.4, margin: 0, color: "#fff", flex: 1 }}>
            Frage {cur.id}: {cur.q}
          </h2>
          <button onClick={() => toggleFlag(cur.id)} title={flagged.has(cur.id) ? "Markierung entfernen" : "Frage markieren"} style={{ background: flagged.has(cur.id) ? "rgba(224,112,112,0.15)" : "rgba(255,255,255,0.06)", border: flagged.has(cur.id) ? "1px solid rgba(224,112,112,0.4)" : "1px solid rgba(255,255,255,0.12)", cursor: "pointer", fontSize: 13, padding: "5px 12px", borderRadius: 18, flexShrink: 0, display: "inline-flex", alignItems: "center", gap: 6, color: flagged.has(cur.id) ? "#e07070" : "#8aa5bf", fontWeight: 600, transition: "all 0.2s" }}>
            <span style={{ fontSize: 16 }}>{flagged.has(cur.id) ? "🚩" : "🏳️"}</span> {flagged.has(cur.id) ? "Markiert" : "Markieren"}
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {cur.opts.map((opt, i) => {
            let optBg = "rgba(255,255,255,0.05)";
            let border = "1px solid rgba(255,255,255,0.1)";
            let textColor = "#c8dff0";
            let letterBg = "rgba(255,255,255,0.1)";
            let letterColor = "#7eaacf";
            if (showResult) {
              if (i === cur.correct) {
                optBg = "rgba(39,174,96,0.15)"; border = "1px solid rgba(39,174,96,0.5)";
                textColor = "#6ee7a0"; letterBg = "rgba(39,174,96,0.3)"; letterColor = "#6ee7a0";
              } else if (i === selected && i !== cur.correct) {
                optBg = "rgba(231,76,60,0.15)"; border = "1px solid rgba(231,76,60,0.5)";
                textColor = "#f0a0a0"; letterBg = "rgba(231,76,60,0.3)"; letterColor = "#f0a0a0";
              } else {
                optBg = "rgba(255,255,255,0.02)"; textColor = "#5a7a95";
              }
            }
            return (
              <button key={i} onClick={() => handleAnswer(i)} disabled={showResult}
                style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "14px 16px", background: optBg, border, borderRadius: 12, cursor: showResult ? "default" : "pointer", textAlign: "left", fontSize: 15, color: textColor, transition: "all 0.2s", lineHeight: 1.45 }}>
                <span style={{ minWidth: 30, height: 30, borderRadius: 8, background: letterBg, color: letterColor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>{letters[i]}</span>
                <span style={{ paddingTop: 4, flex: 1 }}>{opt}</span>
                {showResult && i === cur.correct && <span style={{ fontSize: 18, flexShrink: 0, paddingTop: 2 }}>✓</span>}
                {showResult && i === selected && i !== cur.correct && <span style={{ fontSize: 18, flexShrink: 0, paddingTop: 2 }}>✗</span>}
              </button>
            );
          })}
        </div>

        {showResult && (
          <div style={{ marginTop: 20, padding: 20, background: "rgba(96,176,240,0.08)", border: "1px solid rgba(96,176,240,0.2)", borderRadius: 14, animation: "fadeIn 0.3s ease" }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#60b0f0", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>💡 Erklärung</div>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: "#b8d4e8" }}>{cur.exp}</p>
            <div style={{ marginTop: 14, padding: "10px 14px", background: "rgba(255,255,255,0.05)", borderRadius: 10, fontSize: 12, color: "#5a8ab5", borderLeft: "3px solid rgba(96,176,240,0.4)" }}>
              📖 <strong style={{ color: "#7eaacf" }}>Quelle:</strong> {cur.ref}
            </div>
          </div>
        )}

        {showResult && (
          <div style={{ marginTop: 20, background: chatOpen ? "rgba(41,128,185,0.08)" : "rgba(41,128,185,0.12)", border: chatOpen ? "1px solid rgba(41,128,185,0.3)" : "1.5px solid rgba(41,128,185,0.4)", borderRadius: 16, overflow: "hidden", transition: "all 0.2s" }}>
            <button onClick={() => setChatOpen(o => !o)} style={{ width: "100%", padding: "16px 18px", background: chatOpen ? "transparent" : "linear-gradient(135deg, rgba(41,128,185,0.15), rgba(52,152,219,0.1))", border: "none", color: "#c8dff0", fontSize: 15, fontWeight: 700, cursor: "pointer", textAlign: "left", display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 22, flexShrink: 0 }}>💬</span>
              <span style={{ flex: 1 }}>
                <span style={{ display: "block" }}>Nicht verstanden? Frag die KI!</span>
                {!chatOpen && <span style={{ display: "block", fontSize: 12, fontWeight: 400, color: "#7eaacf", marginTop: 3 }}>Hier antippen – Claude erklärt dir die Antwort ausführlich</span>}
              </span>
              <span style={{ fontSize: 14, color: "#60b0f0", transform: chatOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s", flexShrink: 0 }}>▼</span>
            </button>

            {chatOpen && (
              <div style={{ padding: "0 14px 14px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                {chatMessages.length === 0 && !chatLoading && (
                  <div style={{ padding: "12px 0 4px", display: "flex", flexWrap: "wrap", gap: 6 }}>
                    <button onClick={() => quickPrompt("Erklär mir das bitte ausführlicher, mit einem konkreten Beispiel aus der Praxis.")} style={{ padding: "8px 12px", background: "rgba(96,176,240,0.1)", border: "1px solid rgba(96,176,240,0.25)", borderRadius: 8, color: "#8cc5ef", fontSize: 12, cursor: "pointer", fontWeight: 500 }}>📖 Ausführlicher erklären</button>
                    <button onClick={() => quickPrompt("Warum sind die anderen Antworten falsch?")} style={{ padding: "8px 12px", background: "rgba(96,176,240,0.1)", border: "1px solid rgba(96,176,240,0.25)", borderRadius: 8, color: "#8cc5ef", fontSize: 12, cursor: "pointer", fontWeight: 500 }}>❓ Andere Antworten?</button>
                    <button onClick={() => quickPrompt("Gib mir eine Eselsbrücke, um mir das zu merken.")} style={{ padding: "8px 12px", background: "rgba(96,176,240,0.1)", border: "1px solid rgba(96,176,240,0.25)", borderRadius: 8, color: "#8cc5ef", fontSize: 12, cursor: "pointer", fontWeight: 500 }}>🧠 Eselsbrücke</button>
                  </div>
                )}

                <div style={{ maxHeight: 360, overflowY: "auto", padding: "10px 0" }}>
                  {chatMessages.map((msg, i) => (
                    <div key={i} style={{ marginBottom: 10, display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
                      <div style={{ maxWidth: "85%", padding: "10px 14px", borderRadius: 12, fontSize: 14, lineHeight: 1.5, background: msg.role === "user" ? "linear-gradient(135deg, #2980b9, #3498db)" : "rgba(255,255,255,0.06)", color: msg.role === "user" ? "#fff" : "#d8e6f2", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                        {msg.content}
                      </div>
                    </div>
                  ))}
                  {chatLoading && (
                    <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: 10 }}>
                      <div style={{ padding: "10px 14px", borderRadius: 12, background: "rgba(255,255,255,0.06)", color: "#7eaacf", fontSize: 14, display: "flex", gap: 4 }}>
                        <span className="pulse-dot" style={{ animation: "pulse 1.4s ease-in-out infinite" }}>●</span>
                        <span className="pulse-dot" style={{ animation: "pulse 1.4s ease-in-out 0.2s infinite" }}>●</span>
                        <span className="pulse-dot" style={{ animation: "pulse 1.4s ease-in-out 0.4s infinite" }}>●</span>
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                  <input
                    type="text"
                    value={chatInput}
                    onChange={e => setChatInput(e.target.value)}
                    onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendChatMessage(chatInput); } }}
                    placeholder="Frag nach..."
                    disabled={chatLoading}
                    style={{ flex: 1, padding: "10px 14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, color: "#fff", fontSize: 14, outline: "none", fontFamily: "inherit" }}
                  />
                  <button onClick={() => sendChatMessage(chatInput)} disabled={chatLoading || !chatInput.trim()} style={{ padding: "10px 16px", background: chatInput.trim() && !chatLoading ? "linear-gradient(135deg, #2980b9, #3498db)" : "rgba(255,255,255,0.08)", border: "none", borderRadius: 10, color: "#fff", fontSize: 14, fontWeight: 600, cursor: chatLoading || !chatInput.trim() ? "default" : "pointer" }}>
                    ➤
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {showResult && (
          <button onClick={nextQuestion} style={{ width: "100%", marginTop: 20, padding: "16px", background: "linear-gradient(135deg, #2980b9, #3498db)", border: "none", borderRadius: 12, color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 20px rgba(41,128,185,0.35)" }}>
            {currentIdx + 1 >= questions.length ? "Ergebnis anzeigen →" : "Nächste Frage →"}
          </button>
        )}
      </div>
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } } @keyframes pulse { 0%, 60%, 100% { opacity: 0.3; } 30% { opacity: 1; } }`}</style>
    </div>
  );
}
