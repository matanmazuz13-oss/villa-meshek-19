"""Refresh the availability calendar from a saved copy of the villa's Vila4u page.

Vila4u embeds the villa's calendar in the page itself (allowedDates: date -> "1 פנוי" / "תפוס").
Save the page (vila4u.com/וילות_בצפון/גליל_מערבי/אבן_מנחם/וילה_משק_19/) and run:
    python3 tools/update-availability.py path/to/saved-page.html
It rewrites js/availability.js. The date of the update is shown on the site."""
import datetime, json, pathlib, re, sys

page = pathlib.Path(sys.argv[1]).read_text(encoding="utf8", errors="replace")
m = re.search(r"allowedDates:\s*(\{.*?\})\s*,", page, flags=re.S)
if not m:
    sys.exit("allowedDates not found in the page")
days = json.loads(m.group(1))
busy = sorted(d for d, v in days.items() if "תפוס" in v)
data = {"updated": datetime.date.today().isoformat(), "from": min(days), "to": max(days), "busy": busy}
out = pathlib.Path(__file__).resolve().parent.parent / "js" / "availability.js"
out.write_text("/* נוצר אוטומטית מלוח הזמינות של הוילה ב-Vila4u – tools/update-availability.py */\n"
               "const AVAIL = " + json.dumps(data, ensure_ascii=False) + ";\n", encoding="utf8")
print(out, len(busy), "busy nights,", data["from"], "to", data["to"])
