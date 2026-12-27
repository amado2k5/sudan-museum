"""Test of the Sudan matcher (countries/sudan-match.json) and the picture screens. Offline; exit code 1 when a case fails."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from openmuseum import country_match, withhold_extra
P = lambda **k: k
C = [("place", P(place=["Sudan"])), ("place", P(place=["Sudan, Kerma"])), ("place", P(place=["Egypt and Sudan"])), ("place", P(place=["Nubia", "Gebel Barkal"])), ("place", P(place=["South Sudan"], culture=["Dinka"])),
 ("place", P(place=["Nubia, Meroe"])), ("place", P(place=["Karanog, Egypt"], culture=["Meroitic"])), ("culture", P(culture=["Kushite"])), (None, P(place=["Egypt"], culture=["Kushite Period", "Dynasty 25"])), ("depicts", P(place=["Egypt"], title=["Scarab of Kushite Ruler Senkamanisken"])), (None, P(place=["Assam", "India"], culture=["Naga"])), (None, P(place=["Syria", "Egypt", "Kush"])), ("place", P(place=["Nuri"])), ("place", P(place=["Omdurman"])), ("place", P(place=["Upper Nubia, Semna"])),
 ("place", P(culture=["Shilluk peoples"])), ("place", P(culture=["Hadendoa"])), ("place", P(place=["Anglo-Egyptian Sudan"])), ("place", P(place=["Old Dongola"])), ("place", P(place=["Sudan"], culture=["Zande"])), ("place", P(culture=["Nuba"])),
 ("culture", P(culture=["Nubian"])), ("culture", P(place=["Nubia"])), ("culture", P(culture=["C-Group"])), ("culture", P(culture=["Zande peoples"])),
 ("depicts", P(place=["England"], title=["The Battle of Omdurman"])), ("depicts", P(place=["France"], title=["View of Khartoum"])),
 (None, P(place=["French Sudan"])), (None, P(place=["Western Sudan"], culture=["Bamana"])), (None, P(place=["Mali, Sudan"], culture=["Dogon"])), (None, P(place=["Soudan français"])),
 (None, P(place=["Egypt, Aswan"], culture=["Nubian"])), (None, P(place=["Egypt, Qustul"], culture=["X-Group"])), (None, P(place=["Democratic Republic of Congo"], culture=["Zande"])), (None, P(place=["Egypt"], title=["Statue of Ramesses II"])),
 (None, P(place=["France"], title=["Dongola kid boots"])), (None, P(place=["Iran, Kerman"])), (None, P(place=["United States"], text=["dyed with Sudan black"])), (None, P(place=["England"], text=["he once served in the Sudan"])), (None, P(place=["Ethiopia"], title=["Processional Cross"])), (None, P(place=["Italy"], culture=["Bari"])), (None, P(place=["Portugal, Beja"])), (None, P(title=["Bongo drums"])), (None, P(culture=["North African (Berber)"])), (None, P(title=["French 75 In Abri"])), (None, P(title=["Speculum moru Dabey"])), (None, P(title=["Dongola, from the Breeds of Horses series"]))]
bad = 0
for want, f in C:
    r = country_match("sudan", **f)
    if r["tier"] != want: bad += 1; print("FAIL", want, r["tier"], f, r.get("reason"), r.get("terms"))
W = [(True, "Refugees in a camp in Darfur", "photograph"), (True, "The Prophet Yusuf at the well", "painting"), (True, "Wounded men after the battle of Omdurman", "photograph"), (True, "Slave caravan on the White Nile", "engraving"), (True, "Slaves in chains at Khartoum", "photograph"), (False, "Coin of Muhammad Ahmad al-Mahdi", "coin"), (False, "Street in Khartoum", "photograph")]
for want, t, k in W:
    g = bool(withhold_extra("sudan", t, "", k).get("image_withheld"))
    if g != want: bad += 1; print("FAIL screen", want, g, t)
print("sudan matcher:", len(C) + len(W), "cases,", bad, "failed"); sys.exit(bool(bad))
