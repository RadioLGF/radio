# Conta os votos do ciclo que terminou (sexta a quinta) e grava ganhadora.json
import json, urllib.request, datetime, zoneinfo, collections
tz = zoneinfo.ZoneInfo("America/Sao_Paulo")
hoje = datetime.datetime.now(tz).date()
sexta_atual = hoje - datetime.timedelta(days=(hoje.weekday() - 4) % 7)
sexta_ant = sexta_atual - datetime.timedelta(days=7)
sem = sexta_ant.isoformat()
url = f"https://radio-lgf-default-rtdb.firebaseio.com/votos/{sem}.json"
votos = json.load(urllib.request.urlopen(url, timeout=30)) or {}
c = collections.Counter(v for v in votos.values() if isinstance(v, str))
mus = {m["id"]: m["t"] for m in json.load(open("musicas.json", encoding="utf-8"))}
rank = [{"id": i, "titulo": mus.get(i, i), "votos": n} for i, n in c.most_common(10) if i in mus]
out = {"ciclo": sem, "ate": (sexta_ant + datetime.timedelta(days=6)).isoformat(),
       "total_votos": sum(c.values()), "ganhadora": rank[0] if rank else None, "ranking": rank,
       "gerado_em": datetime.datetime.now(tz).isoformat(timespec="minutes")}
json.dump(out, open("ganhadora.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(json.dumps(out, ensure_ascii=False))
