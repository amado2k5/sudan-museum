"""The picture screen of Sudan's Commons run: (title, description, categories, expected reason or withheld mark)."""
import sys, os
sys.argv = ["commons.py", "sudan"]; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import commons
W, P, H, R = "war-victims-refugees-or-privacy", "picture-of-violence-or-enslaved-people", "depicts-prophet-or-companion", "photograph-of-human-remains"
C = [("Pyramids of Meroe north cemetery.jpg", "Pyramids", "Pyramids of Meroe", ""), ("The Battle of Omdurman 1898.jpg", "Print of the war in the Sudan", "Battle of Omdurman", ""),
 ("Darfur village.jpg", "burnt in the Darfur conflict", "Darfur", W), ("Refugee camp.jpg", "", "Darfur", W), ("Slave caravan Kordofan.jpg", "", "Kurdufan", P),
 ("Archangel Michael from Faras.jpg", "wall painting", "Fresco-secco Nubian paintings from Faras", ""), ("Nativity from Faras Cathedral.jpg", "", "Faras", H),
 ("Bishop Marianos with the Virgin and Child.jpg", "", "Faras", H), ("Bishop Petros with Saint Peter.jpg", "", "Faras", ""), ("Christ Church Port Sudan.jpg", "", "Churches in Sudan", ""),
 ("Tomb of the Mahdi Omdurman.jpg", "", "Tomb of the Mahdi", ""), ("Statue of Taharqa Kerma Museum.jpg", "black granite", "Kerma Museum", ""),
 ("Dervishes at Hamed al-Nil.jpg", "Sufi ceremony", "Dervishes of Sudan", ""), ("Skeleton in a Kerma grave.jpg", "", "Kerma", R), ("Khartoum market.jpg", "قتلى", "", W)]
bad = 0
for t, d, c, want in C:
    why, f = commons.iraq_screen("File:" + t, d, c, "")
    got = why or f.get("image_withheld", "")
    if got != want: bad += 1; print("WRONG", t, "| got", got, "| want", want)
print(len(C), "cases,", bad, "failed")
