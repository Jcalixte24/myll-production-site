"""Génère les six pages intérieures. index.html est écrit à la main.
Tous les textes modifiables sont ici : python outils/build.py"""
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
NAV = [("index.html", "Accueil"), ("qui-sommes-nous.html", "Qui sommes-nous ?"), ("services.html", "Nos services"),
       ("projets.html", "Nos projets"), ("ambe-kele.html", "Ambé Kélé"), ("banque-de-sons.html", "Banque de sons"),
       ("ils-nous-ont-fait-confiance.html", "Ils nous ont fait confiance"), ("contact.html", "Contact")]
WA = "https://wa.me/2250102529724"
PARTENAIRES = [("ministere-culture-francophonie", "Ministère de la Culture et de la Francophonie"), ("yelams-couleur", "YELAM’S Créative"),
               ("cote-d-ivoire-cinema", "Côte d’Ivoire Cinéma"), ("majestic-cinema", "Majestic Cinéma"), ("booya-studios", "Booya Studios"),
               ("yeshu-agency", "Yeshu Agency"), ("matoo", "Matoo"), ("efees", "Agence EFFEES"),
               ("insaac", "INSAAC"), ("baab", "BAAB"), ("ldf-groupe", "LDF Groupe, Librairie de France")]
MARQUES = ["GNA Assurances", "Vinci Group", "THOG Agency", "BBL Energy Drink", "MDA Thérapie", "SNKA", "BRVM", "Corlay"]


def img(src, alt, classe=""):
    return f'<img class="{classe}" src="{src}" alt="{alt}" loading="lazy">'


def bande(mots):
    ligne = "".join(f"<span>{m}</span><i></i>" for m in mots)
    return f'<div class="bande" aria-hidden="true"><div>{ligne}{ligne}</div></div>'


def logos():
    return '<ul class="logos">' + "".join(f'<li>{img(f"logos/{f}.png", n)}</li>' for f, n in PARTENAIRES) + "</ul>"


def bloc(ident, contenu, classe=""):
    return f'<section class="s bloc {classe}" id="{ident}"><div class="large">{contenu}</div></section>\n'


def page(fichier, titre, ligne, chapo, corps, scripts=""):
    suivant = NAV[(NAV.index(next(n for n in NAV if n[0] == fichier)) + 1) % len(NAV)]
    liens = "".join(f'<a href="{h}">{n}</a>' for h, n in NAV[1:])
    (RACINE / fichier).write_text(f'''<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{titre} — MYLL Production</title>
<meta name="description" content="{chapo}">
<meta name="theme-color" content="#0b0907">
<link rel="icon" href="logos/myll-production.png">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/corde.css">
<link rel="stylesheet" href="assets/relief.css">
<link rel="stylesheet" href="assets/pages.css">
<link rel="stylesheet" href="assets/nuit.css">
<script type="importmap">{{"imports":{{"three":"https://unpkg.com/three@0.160.0/build/three.module.js","three/addons/":"https://unpkg.com/three@0.160.0/examples/jsm/"}}}}</script>
</head>
<body class="interieure">
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="tete"><a class="marque" href="index.html" aria-label="MYLL Production, accueil"><img src="logos/myll-production-blanc.png" alt="MYLL Production" width="70" height="50"></a></header>
<main>
<section class="s une" id="une">
  <div class="scene3d petit" id="scene3d"><img src="logos/myll-production-blanc.png" alt="MYLL Production"></div>
  <h1 class="titre-p" id="titre-p">{ligne}</h1>
  <canvas class="corde" id="c-une" aria-hidden="true"></canvas>
  <p class="chapo" id="contenu">{chapo}</p>
</section>
{corps}
<footer class="fin">
  <a class="suivant" href="{suivant[0]}"><small>Scène suivante</small>{suivant[1]} →</a>
  <div class="scene3d fin3d" id="scene3d-fin"><img src="logos/myll-production-blanc.png" alt="MYLL Production" loading="lazy"></div>
  <p class="slogan">Music to stand out</p>
  <nav aria-label="Pages du site">{liens}</nav>
  <small>© 2021–2026 MYLL Production · Abidjan</small>
</footer>
</main>
<script>window.MYLL_ENTRE = true;</script>
<script src="assets/corde-son.js"></script>
<script src="assets/corde.js"></script>
{scripts}<script src="assets/commun.js"></script>
<script src="assets/relief.js"></script>
<script type="module" src="assets/logo3d.js"></script>
</body>
</html>
''', encoding="utf-8")


# ---------- Qui sommes-nous ----------
ETAPES = [
    ("2021", "Abidjan", "Naissance de MYLL Production", "Une maison de production phonographique ivoirienne.", ""),
    ("Déc. 2024", "Abidjan", "Certification BOOST by SIMA × CNM Paris", "Parcours 360 des métiers des industries de la musique.", ""),
    ("Nov. 2025", "Dakar", "Résidence artistique", "KIM’ART SOUND × AFRIC’ART PROGRESS, avec l’Institut français de Paris.", ""),
    ("Mars 2026", "Abidjan", "Avant-première d’Allah n’est pas obligé", "Long métrage de Zaven Najjar, distribué par Pathé dans 8 pays africains.", ""),
    ("Avril 2026", "Marseille", "Festival Music & Cinéma de Marseille", "Délégation Création Africa de l’Institut français (20 compositeurs africains), programme « Lab on Mars », table ronde « Composer pour l’image en Afrique ».", ""),
    ("Nov. 2026", "Abidjan", "BOMLAAH, au YELAM’S", "La première édition : masterclass le jour, ciné-concert le soir.", "img/bomlaah-saluts.jpg"),
    ("Déc. 2026", "Abidjan", "Masterclass à l’ESCA Ciné", "Musique de film et sound design, le 2 décembre.", "img/affiche-esca.jpg"),
]
etapes = "".join(
    f'<li class="jalon"><article><small>{d} · {v}</small><h3>{t}</h3><p>{p}</p>{img(i, t) if i else ""}</article></li>'
    for d, v, t, p, i in ETAPES)
page("qui-sommes-nous.html", "Qui sommes-nous ?", "Qui sommes-nous ?", "Fondée en 2021 à Abidjan, MYLL Production est une entreprise de production phonographique ivoirienne.",
     bloc("maison", '''<h2>Une maison de production sonore.</h2>
<div class="trois"><article class="pave o"><h3>Ce que nous faisons</h3><p>MYLL Production conçoit et produit l’univers sonore des entreprises et des marques, des identités sonores aux bandes originales de films.</p></article>
<article class="pave n"><h3>Notre vision</h3><p>Structurer et créer de la valeur dans les industries culturelles et créatives.</p></article>
<article class="pave w"><h3>En 2026</h3><p>La maison a produit BOMLAAH, un événement qui réunit musique et image : masterclass le jour, ciné-concert le soir.</p></article></div>''')
     + bande(["Musique à l’image", "Identité sonore", "Prise de son", "Mixage", "Culture"])
     + bloc("fondateur", f'''<div class="duo">{img("img/illman-toure.jpg", "Illman Touré, fondateur de MYLL Production", "portrait")}
<div><h2>Illman Touré, alias Sir Heal.</h2><p>Compositeur et sound designer basé à Abidjan, il fusionne héritage africain et technologies immersives pour créer des architectures sonores où le son devient un acteur narratif. De l’identité de marque à la musique de film, il développe une signature hybride et moderne, toujours au service du récit.</p>
<div class="chiffres"><p><b data-n="6">6</b>années d’expérience</p><p><b data-n="30">30</b>productions</p><p><b data-n="7">7</b>collaborations</p></div>
<a class="b" href="https://sir-heal.lovable.app/" target="_blank" rel="noopener">Son site, Sir Heal ↗</a></div></div>''')
     + bloc("parcours", f'<h2>Une trajectoire qui s’accélère.</h2><ol class="chemin">{etapes}</ol>')
     + bloc("formations", '''<h2>Se former, sans cesse.</h2><div class="quatre">
<article class="pave o"><b>2024</b><p>BOOST by SIMA · CNM Paris</p></article><article class="pave n"><b>2022</b><p>Wwise 101 · Audiokinetic</p></article>
<article class="pave w"><b>2022</b><p>Songwriting · Berklee</p></article><article class="pave o"><b>2022</b><p>Music and social action · Yale</p></article></div>'''))

# ---------- Services ----------
def metier(ident, nom, accroche, points, vus_titre, vus, couleur, visuel, alt):
    li = "".join(f"<li>{p}</li>" for p in points)
    vu = "".join(f"<span>{v}</span>" for v in vus)
    return bloc(ident, f'''<div class="duo"><div><h2>{nom}</h2><p class="accroche">{accroche}</p><ul class="points">{li}</ul></div>
{img(visuel, alt, "cliche")}</div><p class="vu-titre">{vus_titre}</p><div class="affichettes {couleur}">{vu}</div>''', "metier")


etapes_m = "".join(f'<article class="flip" tabindex="0"><div><div class="recto"><b>0{i}</b><h3>{t}</h3><span class="onde"></span></div><div class="verso"><p>{p}</p></div></div></article>'
                   for i, (t, p) in enumerate([("Écoute", "Votre besoin, votre public, votre univers."), ("Proposition", "Une direction sonore et un devis clair."),
                                               ("Création", "Composition, prise de son, montage."), ("Livraison", "Mixage, master et fichiers prêts à diffuser.")], 1))
page("services.html", "Nos services", "Nos services", "Toute la chaîne audio, un même soin : prise de son, montage, mixage, livraison, pour le cinéma, les entreprises et les artistes.",
     bloc("chaine", '<h2>Toute la chaîne audio.</h2><ol class="chaine"><li>Prise de son</li><li>Montage</li><li>Mixage</li><li>Livraison</li></ol><p class="centre"><a class="b plein" href="#cinema">Cinéma</a> <a class="b" href="#entreprises">Entreprises</a> <a class="b" href="#artistes">Artistes</a></p>')
     + metier("cinema", "Cinéma", "Le son et la musique de vos œuvres, du court au long métrage.", ["Musique de film et bande originale", "Prise de son", "Montage son, sound design et mixage"],
              "Vu dans", ["Eeeh Papa<em>2026</em>", "On the Surface<em>2025</em>", "Allah n’est pas obligé<em>2024 · ingénierie du son</em>", "Soirée de Wow<em>2022</em>"], "films", "img/bomlaah-orchestre.jpg", "Ciné-concert BOMLAAH, musiciens en direct")
     + metier("entreprises", "Entreprises", "Un univers sonore qui rend votre marque reconnaissable.", ["Identité sonore et branding sonore", "Films institutionnels", "Jingles, habillage et musique d’événement"],
              "Vu pour", ["SNKA<em>2026</em>", "Corlay<em>60 ans</em>", "Vinci Group", "GNA Assurances", "THOG Agency", "BBL Energy Drink"], "marques", "img/illus-cordes.jpg", "Illustration : cordes en mouvement")
     + metier("artistes", "Artistes", "Un accompagnement de la création à la production.", ["Production et arrangement", "Prise de son et mixage", "Direction artistique et structuration de projets"],
              "Collaborations", ["GapC", "Etser Emmanuel", "Bloom Trappers", "Morijah"], "artistes", "img/ed1-percussions.jpg", "Percussions en répétition")
     + bande(["Cinéma", "Entreprises", "Artistes", "Culture & formation"])
     + bloc("culture", f'''<div class="duo"><div><p class="etiquette">Nouveau volet · 2027</p><h2>La maison des projets culturels et de la formation.</h2><p>À partir de 2027, MYLL Production ouvre un volet consacré aux projets culturels et à la formation.</p><a class="b plein" href="contact.html">Nous en parler</a></div>{img("img/bomlaah-masterclass.jpg", "Masterclass BOMLAAH 2026", "cliche")}</div>''')
     + bloc("methode", f'<h2>De l’idée au master final.</h2><div class="quatre">{etapes_m}</div>'))

# ---------- Projets ----------
photos = "".join(f'<figure>{img(f"img/{f}.jpg", a)}</figure>' for f, a in [
    ("bomlaah-orchestre", "L’orchestre sur scène"), ("bomlaah-public", "Le public"), ("bomlaah-cuivres", "Les cuivres"),
    ("bomlaah-scene", "La scène"), ("ed1-panel", "Table ronde"), ("bomlaah-ensemble", "L’ensemble"), ("ed1-salle", "La salle"), ("bomlaah-saluts", "Les saluts")])
MUS = ["anani-kouadio", "bonzi", "doh", "gapc", "hamed-keita", "judes-konan", "koffi", "kra", "lionel-kesse", "ogoh", "roxanne-ngoran", "sika", "tiemoko"]
musiciens = "".join(f'<li>{img(f"img/musiciens/{m}.jpg", m.replace("-", " ").title())}</li>' for m in MUS)
page("projets.html", "Nos projets", "Nos projets", "Au-delà des commandes, MYLL Production porte des projets culturels qui font vivre la création ivoirienne.",
     bloc("bomlaah", '''<div class="rideau" aria-hidden="true"><i></i><i></i></div>
<p class="etiquette">Ciné-concert · Édition 1 · 13 novembre 2026</p><h2 class="geant">BOMLAAH</h2>
<p class="centre texte">Première édition, au YELAM’S (Treichville, Abidjan) : cinq masterclass le matin avec sept experts, puis un ciné-concert où des courts métrages ivoiriens ont été joués en direct par treize musiciens sur une partition originale. Un événement MYLL Production, en coproduction avec YELAM’S Créative et avec le soutien du Ministère de la Culture et de la Francophonie.</p>
<div class="chiffres grands"><p><b data-n="5">5</b>masterclass</p><p><b data-n="72">72</b>participants</p><p><b data-n="13">13</b>musiciens en live</p><p><b data-n="180">180</b>spectateurs</p></div>
<p class="centre"><a class="b plein" href="https://bomlaah.com" target="_blank" rel="noopener">Visiter bomlaah.com ↗</a> <a class="b" href="https://bomlaah.com/edition-1/" target="_blank" rel="noopener">Revivre l’édition 1 ↗</a></p>''', "bomlaah")
     + bloc("films", f'''<h2>Les courts métrages du ciné-concert.</h2><div class="films"><figure>{img("img/affiche-kids-see-ghosts.jpg", "Kids See Ghosts")}<figcaption><b>Kids See Ghosts</b>Un film de Daniel Thalmas</figcaption></figure>
<figure>{img("img/affiche-point-de-non-retour.jpg", "Point de non retour")}<figcaption><b>Point de non retour</b>Joué en direct par les musiciens</figcaption></figure></div>''')
     + bloc("soiree", f'<h2>La soirée en images.</h2><div class="ronde" id="ronde">{photos}</div><p class="centre">Glissez pour faire tourner.</p><details class="equipe"><summary class="b">Voir les 13 musiciens de l’édition 1</summary><ul>{musiciens}</ul></details>')
     + bloc("masterclass", f'''<div class="duo">{img("img/affiche-esca.jpg", "Affiche de la masterclass à l’ESCA Ciné", "cliche")}<div><p class="etiquette">Masterclass · 2 décembre 2026</p><h2>Musique de film &amp; sound design.</h2><p>« L’art de raconter en images : composition, orchestration et sound design. » Une masterclass animée par Illman Touré à l’ESCA Ciné (École Spécialisée de Cinéma et Audiovisuel), à Abidjan, pour échanger avec de futurs professionnels du cinéma.</p></div></div>''')
     + bloc("ambe", f'''<h2 class="geant brun">Ambé Kélé</h2><p class="centre texte">« Nous sommes un », en dioula. Notre prochain rendez-vous : avril 2027.</p>{img("img/ambe-kele.jpg", "Visuel d’ambiance Ambé Kélé", "large-img")}<p class="centre"><a class="b plein" href="ambe-kele.html">Découvrir la résidence</a></p>'''))

# ---------- Ambé Kélé ----------
def paves(liste):
    return "".join(f'<article class="pave {c}"><h3>{t}</h3><p>{p}</p></article>' for c, t, p in liste)


page("ambe-kele.html", "Ambé Kélé", "Ambé Kélé", "« Nous sommes un », en dioula : une résidence d’immersion de 12 jours à Abidjan pour la musique à l’image, en avril 2027.",
     bloc("pourquoi", '<h2>Pourquoi cette résidence.</h2><p class="centre texte">En Côte d’Ivoire, le compositeur de musique à l’image est souvent associé au film une fois les décisions créatives et budgétaires prises. Il n’existe pas aujourd’hui de formation spécialisée, alignée sur les standards internationaux et adaptée au marché local.</p><div class="quatre">'
          + paves([("o", "Formation spécialisée", "Synchronisation, composition sur image, enregistrement pour le film, méthodes professionnelles."),
                   ("n", "Dialogue", "Entre compositeurs, réalisateurs et producteurs, dès le développement des projets."),
                   ("w", "Culture économique et juridique", "Droits d’auteur, contrats de commande, édition, financement."),
                   ("o", "Réseau et débouchés", "Festivals, marchés, producteurs.")]) + '</div>')
     + bloc("temps", '<h2>Un projet en trois temps.</h2><div class="trois">'
            + paves([("w", "1. BOMLAAH", "<strong>Révéler et fédérer.</strong> Masterclass et ciné-concert, le 13 novembre 2026."),
                     ("o", "2. Ambé Kélé", "<strong>Professionnaliser et relier.</strong> Résidence de 12 jours, avril 2027."),
                     ("n", "3. Incubateur", "<strong>Insérer et entreprendre.</strong> Trois mois, de mai à juillet 2027.")]) + '</div>')
     + bande(["Ambé Kélé", "Nous sommes un", "Avril 2027", "Abidjan"])
     + bloc("residence", f'''<h2>La résidence.</h2>{img("img/ambe-kele.jpg", "Visuel d’ambiance Ambé Kélé", "large-img")}
<div class="chiffres grands"><p><b data-n="12">12</b>jours</p><p><b data-n="6">6</b>binômes compositeur / réalisateur</p><p><b data-n="4">4</b>mentors</p><p><b data-n="12">12</b>thématiques</p></div>
<ul class="noms"><li>Métier de la musique à l’image</li><li>Dialogue réalisateur-compositeur</li><li>Synchronisation</li><li>Enregistrement pour le film</li><li>Production</li><li>Droits et économie</li><li>Pitching</li><li>Distribution et festivals</li></ul>
<div class="trois">{paves([("n", "Le matin", "Masterclass."), ("o", "L’après-midi", "Création accompagnée : chaque binôme mène une œuvre de l’idée à la restitution."), ("w", "Le soir", "Rencontres.")])}</div>
<p class="centre texte">À l’arrivée : six œuvres originales présentées devant un jury de professionnels, six pitchs et le lancement du Réseau Ambé Kélé.</p>''')
     + bloc("objectifs", '''<h2>Nos objectifs.</h2><p class="centre texte">Contribuer à structurer la filière de la musique à l’image en Côte d’Ivoire et à insérer professionnellement ses jeunes talents.</p>
<ul class="points"><li>Former les compositeurs ivoiriens aux standards internationaux de la musique à l’image.</li><li>Favoriser l’insertion par des missions réelles, des mises en relation avec des réalisateurs et l’appui à la formalisation de l’activité.</li><li>Fonder le Réseau Ambé Kélé, communauté durable de compositeurs, réalisateurs et producteurs.</li><li>Valoriser le processus de création et les œuvres issues de la résidence.</li></ul>''')
     + bloc("candidatures", f'''<p class="etiquette centre">Appel à candidatures</p><h2 class="geant">Janvier – février 2027</h2><p class="centre texte">Douze artistes seront sélectionnés par un comité artistique, qui recherchera la parité et la diversité des parcours.</p>
<p class="centre"><a class="b plein" href="{WA}?text=Bonjour%20MYLL%20Production%2C%20je%20souhaite%20%C3%AAtre%20pr%C3%A9venu%20de%20l%E2%80%99appel%20%C3%A0%20candidatures%20Amb%C3%A9%20K%C3%A9l%C3%A9." target="_blank" rel="noopener">Me prévenir à l’ouverture</a></p>'''))

# ---------- Banque de sons ----------
SONS = [("Jingle radio", "jingle", "o"), ("Logo sonore", "logo", "n"), ("Percussions", "percu", "w"), ("Kora", "kora", "o"),
        ("Tension de film", "tension", "n"), ("Nappe douce", "nappe", "w"), ("Balafon", "balafon", "o"), ("Basse", "basse", "n")]
pads = "".join(f'<button type="button" class="pad {c}" data-son="{k}"><span class="onde"></span>{n}</button>' for n, k, c in SONS)
page("banque-de-sons.html", "Banque de sons", "Banque de sons", "Écoutez les sons proposés par MYLL Production et contactez-nous pour les obtenir.",
     bloc("pads", f'<h2>Touchez, écoutez.</h2><p class="centre">Ces extraits sont des maquettes générées dans votre navigateur, en attendant la sélection de la banque.</p><div class="pads">{pads}</div><p class="centre"><a class="b plein" href="{WA}?text=Bonjour%20MYLL%20Production%2C%20je%20cherche%20un%20son%20%3A%20" target="_blank" rel="noopener">Demander un son</a></p>')
     + bande(["Jingles", "Ambiances", "Percussions", "Cordes", "Bruitages"])
     + bloc("piano", '''<h2>Le piano, au bout des doigts.</h2><p class="centre">Touchez les touches, ou jouez au clavier de votre ordinateur : A W S E D F T G Y H U J K O L P M.</p>
<p class="centre"><button class="b plein" id="piano-demo" type="button" aria-pressed="false">▶ Écouter un morceau</button></p>
<div class="piano-scene" id="piano-scene"><canvas id="notes" aria-hidden="true"></canvas><div class="keys" id="keys" role="group" aria-label="Clavier de piano, deux octaves"></div></div>'''),
     '<script src="assets/piano.js"></script>\n')

# ---------- Ils nous ont fait confiance ----------
page("ils-nous-ont-fait-confiance.html", "Ils nous ont fait confiance", "Ils nous ont fait confiance", "Marques, institutions et structures culturelles avec lesquelles nous avons collaboré.",
     bloc("partenaires", f'<h2>Partenaires de BOMLAAH.</h2>{logos()}')
     + bande(MARQUES)
     + bloc("marques", '<h2>Marques et entreprises.</h2><ul class="noms">' + "".join(f"<li>{m}</li>" for m in MARQUES) + "</ul>")
     + bloc("ensemble", f'''<div class="duo">{img("img/bomlaah-ciel.jpg", "BOMLAAH en plein air", "cliche")}<div><h2>Une filière qui se structure.</h2><p>Du film institutionnel au long métrage, de la marque au festival, nous construisons des collaborations durables avec celles et ceux qui font vivre les industries culturelles et créatives.</p><a class="b plein" href="contact.html">Collaborer avec nous</a></div></div>'''))

# ---------- Contact ----------
page("contact.html", "Contact", "Écrivons ensemble.", "Décrivez votre projet : nous vous répondons rapidement, sous 48 h.",
     bloc("ecrire", f'''<div class="duo"><form id="contact-form" class="formulaire"><h2>Votre projet.</h2>
<label>Nom<input name="nom" autocomplete="name" required></label><label>Structure (facultatif)<input name="structure" autocomplete="organization"></label>
<label>Votre besoin<select name="besoin"><option>Cinéma</option><option>Entreprise</option><option>Artiste</option><option>Banque de sons</option><option>Autre</option></select></label>
<label>Message<textarea name="message" rows="5" required></textarea></label><button class="b plein" type="submit">Envoyer via WhatsApp</button><p>Le message s’ouvre dans WhatsApp, rien n’est enregistré sur le site.</p></form>
<div class="pave n coord"><h3>Illman Touré</h3><p>Fondateur · compositeur</p><p><small>Ville</small>Abidjan, Côte d’Ivoire</p>
<p><small>WhatsApp</small><a href="{WA}" target="_blank" rel="noopener">+225 01 02 52 97 24 ↗</a></p>
<p><small>Réseaux</small><a href="https://www.instagram.com/_sir_heal" target="_blank" rel="noopener">Instagram ↗</a> · <a href="https://www.linkedin.com/in/illman-tour%C3%A9-973a52bb/" target="_blank" rel="noopener">LinkedIn ↗</a></p>
<p><small>Nos sites</small><a href="https://bomlaah.com" target="_blank" rel="noopener">bomlaah.com ↗</a> · <a href="https://sir-heal.lovable.app/" target="_blank" rel="noopener">Sir Heal ↗</a></p>
<a class="b plein" href="index.html#contact">● Laisser un message vocal</a></div></div>'''))
print("6 pages générées")
