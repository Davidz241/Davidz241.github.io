# Godot-Spiel für Projekt 3 einbinden

## Godot-Export

1. Godot öffnen und das Projekt 3 laden.
2. Unter **Projekt > Export...** ein neues **Web**-Preset erstellen.
3. Threads/SharedArrayBuffer beim Export deaktiviert lassen, falls das Spiel auf GitHub Pages läuft.
4. Als Exportpfad wählen:

   `games/project3/index.html`

   Der relativen Pfad muss im Dateisystem des Portfolios liegen:

   `Davidz241.github.io/games/project3/`

5. Das Projekt exportieren.

Im Ordner `games/project3` sollten unter anderem liegen:

- `index.html`
- `index.js`
- `index.wasm`
- `index.pck`
- gegebenenfalls `index.audio.worklet.js`
- gegebenenfalls `index.worker.js`
- gegebenenfalls eine `index.icon.png`

Die Dateinamen können je nach Godot-Version anders heißen. Wichtig: Die komplette Exportdatei-Gruppe muss zusammen in denselben Ordner kopiert werden.

## Lokales Testen

Eine Godot-Webversion nicht über direkten `file://`-Aufruf testen. Stattdessen im Portfolioordner einen lokalen Webserver starten:

```powershell
python -m http.server 8000
```

Danach öffnen:

`http://localhost:8000/index.html`

Projekt 3 anklicken. Das Spiel wird in `games/project3/index.html` eingebettet.

## GitHub Pages

Die Ordnerstruktur und alle Exportdateien mit `git add`, `git commit` und `git push` hochladen. GitHub Pages muss für den Repository-Branch aktiviert sein.

Bei Browserproblemen:

- Safari, Firefox oder Chrome aktualisieren.
- Keine Dateien einzeln umbenennen oder verschieben.
- Keine komprimierten `.gz`- oder `.br`-Dateien allein hochladen, ohne die entsprechende `.wasm`, `.pck` und `.js` Variante.
- WebGL-Unterstützung im Browser prüfen.
- Bei Godot 4 das Web-Export-Template installiert haben.
