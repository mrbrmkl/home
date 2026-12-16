function DatumAnzeigen () {
	var Wochentagname = new Array("Sunday", "Monday", "Tuesday", "Wednesday",
								"Thursday", "Friday", "Saturday");
	var Jetzt = new Date();
	var Tag = Jetzt.getDate();
	var Monat = Jetzt.getMonth() + 1;
	var Jahr = Jetzt.getYear();
	if (Jahr < 999)
	Jahr += 1900;
	var Stunden = Jetzt.getHours();
	var Minuten = Jetzt.getMinutes();
	var Sekunden = Jetzt.getSeconds();
	var WoTag = Jetzt.getDay();
	var Vortag = (Tag < 10) ? "0" : "";
	var Vormon = (Monat < 10) ? ".0" : "/";
	var Vorstd = (Stunden < 10) ? "0" : "";
	var Vormin = (Minuten < 10) ? ":0" : ":";
	var Vorsek = (Sekunden < 10) ? ":0" : ":";
	var Datum = Vortag + Tag + Vormon + Monat + "/" + Jahr;
	var Uhrzeit = Vorstd + Stunden + Vormin + Minuten + Vorsek + Sekunden;
	var Gesamt = Wochentagname[WoTag] + ", " + Datum + ", " + Uhrzeit;
	var GesamtShort0 = Wochentagname[WoTag] + " " + Datum;
	var GesamtShort1 = Uhrzeit;

	if (DHTML) {
		if (NS4) {
	  		setContent("id", "Datum", null, '<span class="Datum">' + GesamtShort0 + "<\/span>");
	  		setContent("id", "Uhr", null, '<span class="Uhr">' + GesamtShort1 + "<\/span>");
		} 
		else {
	  		setContent("id", "Datum", null, GesamtShort0);
	  		setContent("id", "Uhr", null, GesamtShort1);
		}
		window.setTimeout("DatumAnzeigen()", 100);
	}
}