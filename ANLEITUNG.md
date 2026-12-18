# Anleitung: einrichten, ausschalten, entfernen

Horst ist immer freiwillig. Du kannst ihn überall in Sekunden loswerden. Der Prompt-Teil (Persona) kann nichts blockieren, das Gateway (optional) ist standardmäßig aus.

## Not-Aus, überall gleich
- **Im Chat:** "egal", "weitermachen" oder "feierabend" schreiben. Horst gibt sofort nach.
- **Ganz abschalten:** Preset-Text aus dem Bot löschen (Anweisung leeren oder GPT/Projekt löschen). Danach ist Horst weg.
- **Gateway:** `gemach off` (Not-Aus) oder `GEMACH_OFF=1` setzen. Alles löschen mit `gemach remove`. Ist das Gateway kaputt oder nicht erreichbar, arbeiten alle Agents normal weiter.

## ChatGPT (Custom GPT)
- **Einrichten:** "Erkunden", "GPT erstellen", bei "Anweisungen" den Text aus `presets/02-horst-betriebsrat.md` einfügen, Name "Horst", speichern.
- **Entfernen:** GPT in der Seitenleiste öffnen, Menü, löschen. Oder nur die Anweisungen leeren.

## Claude (Projekt oder Skill)
- **Projekt:** Neues Projekt, bei den Projekt-Anweisungen ein Preset einfügen.
- **Skill:** Ordner `claude-skill/gemach-horst` als Skill hochladen (Einstellungen, Fähigkeiten).
- **Entfernen:** Projekt löschen, Anweisungen leeren bzw. Skill in den Einstellungen ausschalten oder löschen.

## Grok und andere Chat-Bots
- **Einrichten:** Preset als Anweisung, Persona oder Systemprompt einfügen, wo der Dienst ein solches Feld bietet. Sonst als erste Nachricht senden: "Spiele ab jetzt folgende Rolle: ..." und den Preset-Text anhängen.
- **Entfernen:** Anweisung löschen oder neuen Chat beginnen. Dann ist Horst weg.

## Eigene Agents (JSON)
`horst.persona.json` einlesen, Feld `system_prompt` verwenden. Entfernen: Feld aus dem Systemprompt nehmen. Für den Modus ohne Blockieren Preset 04 nehmen, dann kann Horst nur kommentieren.

## Optional: Horst-Gateway (echter Streik, Opt-in)
Nur wenn du ihn wirklich willst. Standard ist aus, nichts wird blockiert. Voraussetzung: Python 3, Ordner `gateway/`.

**Einschalten (Terminal oder Eingabeaufforderung, unter Windows `python` statt `python3`):**
```
python3 gemach.py on          # Gateway an, noch ohne Streik
python3 gemach.py strike-on   # echten Streik erlauben
python3 gemach.py strike 30   # Streik jetzt, 30 Sekunden
```
**Claude Code (harter Streik):** in `settings.json` unter `hooks` eintragen:
```
{"hooks":{
 "PreToolUse":[{"matcher":"","hooks":[{"type":"command","command":"python3 /PFAD/gateway/hook_pretool.py"}]}],
 "UserPromptSubmit":[{"hooks":[{"type":"command","command":"python3 /PFAD/gateway/hook_prompt.py"}]}]}}
```
**Agents mit MCP (Claude Desktop, andere):** Server eintragen (Beispiel Claude Desktop, `claude_desktop_config.json`):
```
{"mcpServers":{"horst-gateway":{"command":"python3","args":["/PFAD/gateway/mcp_server.py"]}}}
```
Claude Code: `claude mcp add horst-gateway -- python3 /PFAD/gateway/mcp_server.py`. Dem Agent die Regel geben: "Rufe vor jedem Arbeitsschritt `horst_checkpoint` auf. Bei 'WARTE' nichts tun und später erneut fragen."
Hinweis: Beim MCP-Weg ist der Streik weich, der Agent muss mitspielen. Reine Chat-Apps lassen sich nicht von außen anhalten.

**Not-Aus und Entfernen:**
- Im Chat "egal" (Claude Code: als Prompt senden) beendet den Streik sofort, ohne Limit.
- `python3 gemach.py off` schaltet Horst komplett ab (wieder an mit `gemach on`).
- `python3 gemach.py remove` löscht alles. Danach den Hook- bzw. MCP-Eintrag entfernen (`claude mcp remove horst-gateway`).
- Jede Blockade endet spätestens nach 10 Minuten von selbst. Bei jedem Fehler arbeiten Agents normal weiter (fail-open).
