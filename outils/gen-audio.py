"""Génère les fichiers audio de Masri avec les voix neuronales gratuites (edge-tts).
Usage : python outils/gen-audio.py liste.json"""
import asyncio, json, os, sys
import edge_tts

LISTE = json.load(open(sys.argv[1], encoding="utf-8"))
DOSSIER = "audio"
os.makedirs(DOSSIER, exist_ok=True)

async def un(item, sem):
    chemin = os.path.join(DOSSIER, item["key"] + ".mp3")
    if os.path.exists(chemin) and os.path.getsize(chemin) > 500:
        return True
    async with sem:
        for essai in range(4):
            try:
                await edge_tts.Communicate(item["text"], item["voice"], rate="-10%").save(chemin)
                if os.path.getsize(chemin) > 500:
                    return True
            except Exception as e:
                print("Erreur", item["key"], e, flush=True)
            await asyncio.sleep(2 + essai * 3)
    if os.path.exists(chemin):
        os.remove(chemin)
    return False

async def main():
    sem = asyncio.Semaphore(4)
    res = await asyncio.gather(*(un(i, sem) for i in LISTE))
    ok = [i["key"] for i, r in zip(LISTE, res) if r]
    voulus = {i["key"] for i in LISTE}
    for f in os.listdir(DOSSIER):  # supprime les anciens fichiers qui ne servent plus
        if f.endswith(".mp3") and f[:-4] not in voulus:
            os.remove(os.path.join(DOSSIER, f))
    json.dump(sorted(ok), open(os.path.join(DOSSIER, "index.json"), "w"))
    print(f"{len(ok)} / {len(LISTE)} fichiers audio prêts", flush=True)

asyncio.run(main())
