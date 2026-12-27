"""Génère les pages HTML du site MYLL Production (en-tête et pied communs)."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://myllproduction.com"  # à confirmer

NAV = [
    ("index.html", "Accueil"),
    ("qui-sommes-nous.html", "Qui sommes-nous ?"),
    ("services.html", "Nos services"),
    ("projets.html", "Nos projets"),
    ("banque-de-sons.html", "Banque de sons"),
    ("ils-nous-ont-fait-confiance.html", "Ils nous font confiance"),
]
CONTACT = "contact.html"


def head(title: str, desc: str, page: str) -> str:
    links = "".join(
        f'<li><a href="{h}"{" aria-current=\"page\"" if h == page else ""}>{t}</a></li>' for h, t in NAV
    )
    cta_cur = ' aria-current="page"' if page == CONTACT else ""
    return f"""<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#0b0907">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<link rel="icon" href="logos/myll-production.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,500;0,600;0,700;0,800;1,600;1,800&family=Open+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/site.css">
</head>
<body>
<div id="glow" aria-hidden="true"></div>
<a class="skip" href="#main">Aller au contenu</a>
<header id="nav">
  <div class="wrap nav-in">
    <a class="logo" href="index.html" aria-label="MYLL Production, accueil"><img src="logos/myll-production-blanc.png" alt="MYLL Production" width="64" height="46"></a>
    <div class="nav-r"><button class="son-btn" id="son" type="button" aria-pressed="false" aria-label="Activer l’ambiance sonore"><span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="t">Ambiance</span></button></div>
    <nav aria-label="Navigation principale">
      <ul id="links">{links}<li><a class="cta" href="{CONTACT}"{cta_cur}>Contact</a></li></ul>
    </nav>
    <button id="burger" aria-label="Menu" aria-expanded="false" aria-controls="links"><span></span><span></span><span></span></button>
  </div>
</header>
<main id="main">
"""


def foot() -> str:
    return f"""</main>
<footer>
  <div class="wrap">
    <div class="foot-g">
      <div>
        <img src="logos/myll-production-blanc.png" alt="MYLL Production" width="78" height="56" loading="lazy">
        <p>Production phonographique ivoirienne. Identités sonores, musiques de films et accompagnement d’artistes.</p>
      </div>
      <ul aria-label="Sites partenaires">
        <li><a href="https://bomlaah.com" target="_blank" rel="noopener">bomlaah.com ↗</a></li>
        <li><a href="https://sir-heal.lovable.app/" target="_blank" rel="noopener">Sir Heal, site d’Illman Touré ↗</a></li>
      </ul>
      <ul aria-label="Pages">
        {"".join(f'<li><a href="{h}">{t}</a></li>' for h, t in NAV[1:])}
        <li><a href="{CONTACT}">Contact</a></li>
      </ul>
    </div>
    <div class="copy"><span>© 2021–2026 MYLL Production · Abidjan, Côte d’Ivoire</span><span>Tous droits réservés</span></div>
  </div>
</footer>
<script src="assets/sons.js"></script>
<script src="assets/site.js"></script>
<script src="assets/music.js"></script>
<script src="assets/piano.js"></script>
<script src="assets/stage.js"></script>
<script src="assets/depth.js"></script>
<script src="assets/scene.js"></script>
<script src="assets/parcours.js"></script>
<script src="assets/trajet.js"></script>
<script src="assets/methode.js"></script>

</body>
</html>
"""


def phead(cue: str, h1: str, lead: str) -> str:
    return f"""<section class="phead"><canvas class="wave" aria-hidden="true"></canvas><div class="wrap">
  <div class="cue rv">{cue}</div>
  <h1 class="rv d1">{h1}</h1>
  <p class="lead rv d2">{lead}</p>
</div></section>
"""


BANDE = f"""<section class="sec"><div class="wrap"><div class="bande rv">
  <h2>Un projet en tête ?<br>Parlons-en.</h2>
  <a class="btn" href="{CONTACT}">Nous contacter</a>
</div></div></section>
"""



def ico(kind: str) -> str:
    paths = {
        "cine": '<rect x="6" y="22" width="52" height="32" rx="4"/><path d="M6 22l8-12h10l-8 12M24 22l8-12h10l-8 12M42 22l8-12h8l-8 12"/><path d="M26 32l14 8-14 8z" fill="currentColor"/>',
        "marque": '<rect x="8" y="10" width="48" height="44" rx="8"/><path d="M16 32h4M24 24v16M32 18v28M40 26v12M48 30v4"/>',
        "mic": '<rect x="24" y="6" width="16" height="30" rx="8"/><path d="M14 30c0 10 8 18 18 18s18-8 18-18M32 48v10M22 58h20"/>',
    }
    return f'<svg class="ico" viewBox="0 0 64 64" width="56" height="56" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{paths[kind]}</svg>'

PIANO = """<section class="piano-sec" id="piano"><div class="wrap">
  <div class="piano-top">
    <div>
      <div class="cue rv">Studio · à vous de jouer</div>
      <h2 class="rv d1">Le piano, <em>au bout des doigts.</em></h2>
      <p class="lead rv d2">Touchez les touches, ou jouez au clavier de votre ordinateur. Chaque note est générée dans votre navigateur.</p>
    </div>
    <div class="piano-btns rv d2">
      <button class="btn plein" id="piano-demo" type="button" aria-pressed="false">▶ Écouter un morceau</button>
    </div>
  </div>
  <div class="piano-scene rv d1" id="piano-scene">
    <canvas id="notes" aria-hidden="true"></canvas>
    <div class="keys" id="keys" role="group" aria-label="Clavier de piano, deux octaves"></div>
  </div>
  <div class="mixer" id="mixer" role="group" aria-label="Table de mixage du morceau">
    <label><span>Piano</span><input type="range" min="0" max="100" value="100" data-bus="piano" aria-label="Volume du piano"></label>
    <label><span>Basse</span><input type="range" min="0" max="100" value="70" data-bus="bass" aria-label="Volume de la basse"></label>
    <label><span>Nappe</span><input type="range" min="0" max="100" value="55" data-bus="pad" aria-label="Volume de la nappe"></label>
  </div>
  <p class="piano-hint" style="margin-top:1.4rem">Clavier : A W S E D F T G Y H U J K O L P M · Le son ne démarre qu’après votre premier geste.</p>
</div></section>
"""




SCENES = {
    "illus-piano.jpg": ("ed1-salle", "Maison"),
    "illus-projecteur.jpg": ("ed1-expert", "Services"),
    "bomlaah-ensemble.jpg": ("bomlaah-orchestre", "Projets"),
    "illus-cordes.jpg": ("ed1-panel", "Sons"),
    "ed1-salle.jpg": ("ed1-sourires", "Merci"),
    "ed1-percussions.jpg": ("", "Bonjour"),
}


def pheadi(cue: str, h1: str, lead: str, img: str) -> str:
    photo_name, mot = SCENES[img]
    lettres = "".join(f'<span style="--k:{i}">{c}</span>' for i, c in enumerate(mot))
    if photo_name:
        fond = f'<img class="bg" src="img/{photo_name}.jpg" alt="" width="1500" height="1000" fetchpriority="high">'
        devant = f'<img class="fg" src="img/fg-{photo_name}.webp" alt="" width="1500" height="1000">'
        genre = "scene"
    else:
        fond = ""
        devant = '<img class="fg solo" src="img/illman-cutout.png" alt="" width="900" height="713">'
        genre = "scene seul"
    return f"""<section class="{genre}">{fond}<div class="mot" aria-hidden="true">{lettres}</div>{devant}<div class="voile"></div>
<div class="wrap">
  <div class="cue rv">{cue}</div>
  <h1 class="rv d1">{h1}</h1>
  <p class="lead rv d2">{lead}</p>
</div>
<div class="touches" aria-hidden="true"></div>
</section>
"""


def photo(name: str, alt: str, cls: str = "", cap: str = "") -> str:
    c = f"<figcaption>{cap}</figcaption>" if cap else ""
    return f'<figure class="media {cls} rv"><img src="img/{name}.jpg" alt="{alt}" width="1500" height="1000" loading="lazy">{c}</figure>'


def band(img: str, cue: str, titre: str, lien: str = "") -> str:
    return (f'<section class="band"><img src="img/{img}.jpg" alt="" width="1500" height="1000" loading="lazy">'
            f'<div class="wrap"><div class="cue rv">{cue}</div><h2 class="rv d1">{titre}</h2>{lien}</div></section>\n')


EXT = ' target="_blank" rel="noopener"'
SIRHEAL = "https://sir-heal.lovable.app/"
MUSICIENS = ["anani-kouadio", "bonzi", "doh", "gapc", "hamed-keita", "judes-konan", "koffi", "kra", "lionel-kesse", "ogoh", "roxanne-ngoran", "sika", "tiemoko"]
MUS = "".join(f'<img src="img/musiciens/{n}.jpg" alt="Musicien de BOMLAAH" width="260" height="325" loading="lazy">' for n in MUSICIENS)

PAGES: dict[str, str] = {}

# =============== ACCUEIL ===============
PAGES["index.html"] = head(
    "MYLL Production — Production phonographique à Abidjan",
    "MYLL Production, société ivoirienne de production phonographique fondée en 2021 : musiques de films, identités sonores, accompagnement d’artistes.",
    "index.html",
) + """<section class="stage" id="stage"><div class="stage-pin">
  <canvas class="wave" id="wave" aria-hidden="true"></canvas>
  <div class="word" id="word" aria-hidden="true"></div>
  <div class="rim" aria-hidden="true"></div>
  <img class="man" src="img/illman-cutout.png" alt="Illman Touré, compositeur, un tambour sous le bras" width="900" height="713" fetchpriority="high">
  <div class="num-ch" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <div class="chap on" data-i="0"><h1>Le son qui <em>porte</em> votre image.</h1><p>MYLL Production, production phonographique à Abidjan : identités sonores, bandes originales, production musicale.</p><div class="btns"><a class="btn plein" href="services.html">Nos services</a><a class="btn" href="projets.html">Nos projets</a></div></div>
  <div class="chap" data-i="1"><h2>Le <em>cinéma</em></h2><p>Bandes originales, mixage final et sound design, du court au long métrage.</p><div class="btns"><a class="btn plein" href="services.html#cinema">Découvrir</a></div></div>
  <div class="chap" data-i="2"><h2>Les <em>marques</em></h2><p>Identités sonores, jingles et musiques de marque qui se reconnaissent.</p><div class="btns"><a class="btn plein" href="services.html#entreprises">Découvrir</a></div></div>
  <div class="chap" data-i="3"><h2>Les <em>artistes</em></h2><p>Production, arrangement et accompagnement de la création à l’album.</p><div class="btns"><a class="btn plein" href="services.html#artistes">Découvrir</a></div></div>
  <div class="hint" aria-hidden="true"><span>Fais défiler</span><i></i></div>
  <div class="strip" aria-hidden="true"></div>
</div></section>

<div class="marquee" aria-hidden="true"><div>
  <span>Bandes originales</span><span>Identités sonores</span><span>Jingles</span><span>Mixage</span><span>Production musicale</span><span>Sound design</span>
  <span>Bandes originales</span><span>Identités sonores</span><span>Jingles</span><span>Mixage</span><span>Production musicale</span><span>Sound design</span>
</div></div>

<section class="sec"><div class="wrap">
  <div class="cue rv">Ce que nous faisons</div>
  <h2 class="rv d1">Trois métiers, <em>une signature.</em></h2>
  <div class="imgcards">
    <a class="icard rv" href="services.html#cinema"><img src="img/ed1-projection.jpg" alt="Projection d’un court métrage lors du ciné-concert BOMLAAH" width="1500" height="1000" loading="lazy"><div><span class="num">01</span><h3>Cinéma</h3><p>Bandes originales, mixage final, sound design.</p><span class="go">Découvrir →</span></div></a>
    <a class="icard rv d1" href="services.html#entreprises"><img src="img/illus-projecteur.jpg" alt="Illustration : un projecteur et des ondes sonores" width="1024" height="576" loading="lazy"><div><span class="num">02</span><h3>Entreprises</h3><p>Identités sonores, jingles, musiques de marque.</p><span class="go">Découvrir →</span></div></a>
    <a class="icard rv d2" href="services.html#artistes"><img src="img/ed1-percussions.jpg" alt="Musiciens sur la scène de BOMLAAH" width="1500" height="1000" loading="lazy"><div><span class="num">03</span><h3>Artistes</h3><p>Production, arrangement, accompagnement.</p><span class="go">Découvrir →</span></div></a>
  </div>
</div></section>

""" + PIANO + """<section class="sec"><div class="wrap">
  <div class="stats rv">
    <div><b>2021</b><span>fondation de MYLL Production</span></div>
    <div><b>30+</b><span>productions à l’actif d’Illman Touré</span></div>
    <div><b>13</b><span>musiciens en live à BOMLAAH</span></div>
    <div><b>180</b><span>spectateurs au ciné-concert</span></div>
  </div>
</div></section>

<section class="sec alt"><div class="wrap split">
  <figure class="portrait rv">
    <img src="img/illman-toure.jpg" alt="Illman Touré dans son studio, un tambour sous le bras" width="1000" height="793" loading="lazy">
    <figcaption><b>Illman Touré</b><span>Fondateur · compositeur · alias Sir Heal</span></figcaption>
  </figure>
  <div>
    <div class="cue rv">Derrière MYLL</div>
    <h2 class="rv d1">Un compositeur, <em>un studio.</em></h2>
    <p class="lead rv d2">Compositeur et sound designer basé à Abidjan, Illman Touré fusionne héritage africain et technologies immersives. Pour lui, le son est un acteur narratif.</p>
    <div class="chips rv d2"><span><b>2026</b> Festival Music &amp; Cinéma de Marseille</span><span><b>2025</b> Résidence à Dakar</span><span><b>2024</b> Certification BOOST by SIMA</span></div>
    <div class="btns rv d3"><a class="btn plein" href="qui-sommes-nous.html">Qui sommes-nous ?</a><a class="btn" href="https://sir-heal.lovable.app/" target="_blank" rel="noopener">Sir Heal ↗</a></div>
  </div>
</div></section>

""" + band("ed1-salle", "À la une", "BOMLAAH, première édition : <em>180 spectateurs, 13 musiciens.</em>",
           '<div class="btns rv d2"><a class="btn plein" href="projets.html#bomlaah">Découvrir le projet</a></div>') + """
<section class="sec"><div class="wrap">
  <div class="cue rv">Sélection de réalisations</div>
  <h2 class="rv d1">Du court métrage <em>à la marque.</em></h2>
  <div class="refs">
    <article class="ref rv"><span class="y">Abidjan · 2026</span><h3>Eeeh Papa</h3><p>Long métrage de Christ Vital. Compositeur de la bande originale et mixage final.</p></article>
    <article class="ref rv d1"><span class="y">Abidjan · 2026</span><h3>Corlay, 60 ans</h3><p>Film institutionnel. Composition de la bande originale.</p></article>
    <article class="ref rv d2"><span class="y">Abidjan · 2026</span><h3>SNKA, Salon National du Karité</h3><p>Branding sonore.</p></article>
  </div>
  <div class="btns"><a class="btn" href="services.html">Toutes nos références</a></div>
</div></section>
""" + BANDE + foot()

# =============== QUI SOMMES-NOUS ===============
PAGES["qui-sommes-nous.html"] = head(
    "Qui sommes-nous ? — MYLL Production",
    "Entreprise ivoirienne de production phonographique fondée en 2021, MYLL Production conçoit l’univers sonore des marques, des films et des artistes.",
    "qui-sommes-nous.html",
) + pheadi("Qui sommes-nous ?", "Une maison de <em>production</em> sonore.",
           "Fondée en 2021 à Abidjan, MYLL Production est une entreprise de production phonographique ivoirienne.", "illus-piano.jpg") + """
<section class="sec" style="padding-top:1rem"><div class="wrap split">
  <div>
    <p class="rv">MYLL Production conçoit et produit l’univers sonore des entreprises et des marques. Son expertise s’étend de la création d’identités sonores à la réalisation de bandes originales pour des films.</p>
    <p class="rv d1">Aujourd’hui, MYLL Production s’inscrit dans une vision de structuration et de création de valeur dans les industries culturelles et créatives.</p>
    <p class="rv d1">En 2026, la maison a produit BOMLAAH, un événement qui réunit musique et image : masterclass le jour, ciné-concert le soir.</p>
    <div class="btns rv d2"><a class="btn plein" href="projets.html">Nos projets</a><a class="btn" href="contact.html">Nous contacter</a></div>
  </div>
  <div class="collage rv">
    <img class="c1" data-speed="-0.04" src="img/ed1-cuivres2.jpg" alt="Les cuivres de l’orchestre sur la scène de BOMLAAH" width="1500" height="1000" loading="lazy">
    <img class="c2" data-speed="0.14" src="img/bomlaah-public.jpg" alt="Le public de BOMLAAH" width="1500" height="1000" loading="lazy">
    <svg class="badge" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="cercle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"/></defs><text><textPath href="#cercle">MYLL PRODUCTION · ABIDJAN · DEPUIS 2021 · </textPath></text><circle cx="60" cy="60" r="6"/></svg>
  </div>
</div></section>

<section class="sec alt"><div class="wrap split">
  <figure class="portrait rv">
    <img src="img/illman-toure.jpg" alt="Illman Touré dans son studio, un tambour sous le bras" width="1000" height="793" loading="lazy">
    <figcaption><b>Illman Touré</b><span>Fondateur · compositeur · alias Sir Heal</span><a href="https://sir-heal.lovable.app/" target="_blank" rel="noopener">Son site, Sir Heal ↗</a></figcaption>
  </figure>
  <div>
    <div class="cue rv">Le fondateur</div>
    <h2 class="rv d1">Illman Touré, <em>alias Sir Heal.</em></h2>
    <p class="rv d2">Compositeur et sound designer basé à Abidjan, il fusionne héritage africain et technologies immersives pour créer des architectures sonores où le son devient un acteur narratif.</p>
    <p class="rv d2">De l’identité de marque à la musique de film, il développe une signature hybride et moderne, toujours au service du récit.</p>
    <div class="stats rv d3" style="grid-template-columns:repeat(3,1fr);margin-top:1.6rem"><div><b>6+</b><span>années d’expérience</span></div><div><b>30+</b><span>productions</span></div><div><b>7+</b><span>collaborations</span></div></div>
  </div>
</div></section>

<section class="parcours" id="parcours" style="--n:7"><div class="parcours-pin">
  <div class="parcours-tete wrap"><div><div class="cue">Parcours</div><h2>Une trajectoire <em>qui s’accélère.</em></h2></div><a class="passer" href="#apres-parcours">Passer ↓</a></div>
  <ol class="piste">
      <li class="etape">
        <span class="ville" aria-hidden="true">Abidjan</span>
        <div class="etape-in">
          <div class="etape-txt"><time>Le début 2021 · Abidjan</time><h3>Naissance de MYLL Production</h3><p>Une maison de production phonographique ivoirienne.</p></div>
          <div class="disque" aria-hidden="true"><i></i><b>2021<small>Abidjan</small></b></div>
        </div>
      </li>
      <li class="etape">
        <span class="ville" aria-hidden="true">Abidjan</span>
        <div class="etape-in">
          <div class="etape-txt"><time>Décembre 2024 · Abidjan</time><h3>Certification BOOST by SIMA × CNM Paris</h3><p>Parcours 360 des métiers des industries de la musique.</p></div>
          <div class="disque" aria-hidden="true"><i></i><b>2024<small>Abidjan</small></b></div>
        </div>
      </li>
      <li class="etape">
        <span class="ville" aria-hidden="true">Dakar</span>
        <div class="etape-in">
          <div class="etape-txt"><time>Novembre 2025 · Dakar</time><h3>Résidence artistique</h3><p>KIM’ART SOUND × AFRIC’ART PROGRESS, avec l’Institut français de Paris.</p></div>
          <div class="disque" aria-hidden="true"><i></i><b>2025<small>Dakar</small></b></div>
        </div>
      </li>
      <li class="etape">
        <span class="ville" aria-hidden="true">Abidjan</span>
        <div class="etape-in">
          <div class="etape-txt"><time>Mars 2026 · Abidjan</time><h3>Avant-première d’<em>Allah n’est pas obligé</em></h3><p>Long métrage de Zaven Najjar, distribué par Pathé dans 8 pays africains.</p></div>
          <div class="disque" aria-hidden="true"><i></i><b>2026<small>Abidjan</small></b></div>
        </div>
      </li>
      <li class="etape">
        <span class="ville" aria-hidden="true">Marseille</span>
        <div class="etape-in">
          <div class="etape-txt"><time>Avril 2026 · Marseille</time><h3>Festival Music &amp; Cinéma de Marseille</h3><p>Délégation Création Africa de l’Institut français (20 compositeurs africains), programme « Lab on Mars », table ronde « Composer pour l’image en Afrique ».</p></div>
          <div class="disque" aria-hidden="true"><i></i><b>2026<small>Marseille</small></b></div>
        </div>
      </li>
      <li class="etape">
        <span class="ville" aria-hidden="true">Abidjan</span>
        <div class="etape-in">
          <div class="etape-txt"><time>Novembre 2026 · Abidjan</time><h3>BOMLAAH, au YELAM’S</h3><p>La première édition : masterclass le jour, ciné-concert le soir.</p></div>
          <figure class="pochette"><img src="img/bomlaah-saluts.jpg" alt="Les saluts à la fin du ciné-concert BOMLAAH" loading="lazy"></figure>
        </div>
      </li>
      <li class="etape">
        <span class="ville" aria-hidden="true">Abidjan</span>
        <div class="etape-in">
          <div class="etape-txt"><time>Décembre 2026 · Abidjan</time><h3>Masterclass à l’ESCA Ciné</h3><p>Musique de film et sound design, le 2 décembre.</p></div>
          <figure class="pochette"><img src="img/affiche-esca.jpg" alt="Affiche de la masterclass Musique de film et sound design à l’ESCA Ciné" loading="lazy"></figure>
        </div>
      </li>
  </ol>
  <div class="portee wrap" role="group" aria-label="Aller à une étape"><button type="button" style="--h:18px" aria-label="Le début 2021, Abidjan"><i></i><span>Le début 2021</span></button><button type="button" style="--h:6px" aria-label="Décembre 2024, Abidjan"><i></i><span>Déc. 2024</span></button><button type="button" style="--h:24px" aria-label="Novembre 2025, Dakar"><i></i><span>Nov. 2025</span></button><button type="button" style="--h:10px" aria-label="Mars 2026, Abidjan"><i></i><span>Mars 2026</span></button><button type="button" style="--h:0px" aria-label="Avril 2026, Marseille"><i></i><span>Avril 2026</span></button><button type="button" style="--h:14px" aria-label="Novembre 2026, Abidjan"><i></i><span>Nov. 2026</span></button><button type="button" style="--h:4px" aria-label="Décembre 2026, Abidjan"><i></i><span>Déc. 2026</span></button></div>
</div></section>
<div id="apres-parcours"></div>

<section class="sec alt"><div class="wrap">
  <div class="cue rv">Formations</div>
  <h2 class="rv d1">Se former, <em>sans cesse.</em></h2>
  <div class="chips rv d2"><span><b>2024</b> BOOST by SIMA · CNM Paris</span><span><b>2022</b> Wwise 101 · Audiokinetic</span><span><b>2022</b> Songwriting · Berklee</span><span><b>2022</b> Music and social action · Yale</span></div>
</div></section>
""" + BANDE + foot()

# =============== SERVICES ===============
PAGES["services.html"] = head(
    "Nos services — MYLL Production",
    "Musique et son pour le cinéma, les entreprises et les artistes : bandes originales, identités sonores, production musicale.",
    "services.html",
) + pheadi("Nos services", "Trois métiers, <em>un même soin.</em>",
           "Que vous réalisiez un film, construisiez une marque ou prépariez un projet musical, nous créons le son qui vous correspond.", "illus-projecteur.jpg") + """
<section class="sec" style="padding-top:1rem"><div class="wrap svc">

  <div class="split" id="cinema"><span class="ghost" aria-hidden="true">CINÉMA</span>
    <div>""" + ico("cine") + """<div class="cue rv">Canal 01</div><h2 class="rv d1">Cinéma</h2>
      <p class="rv d1">Le son et la musique de vos œuvres, du court au long métrage.</p>
      <ul class="l rv d2"><li>Composition de bande originale</li><li>Mixage final et sound design</li><li>Musique pour publicité et film institutionnel</li></ul>
      <p class="seen rv d2"><b>Vu dans :</b> Eeeh Papa (2026) · On the Surface (2025) · Soirée de Wow (2022) · Allah n’est pas obligé (2024, ingénierie du son)</p>
    </div>
    """ + photo("ed1-projection", "Projection d’un court métrage accompagné en direct à BOMLAAH", "", "Ciné-concert BOMLAAH · 13 musiciens en direct") + """
  </div>

  <div class="split rev" id="entreprises"><span class="ghost" aria-hidden="true">MARQUES</span>
    <div>""" + ico("marque") + """<div class="cue rv">Canal 02</div><h2 class="rv d1">Entreprises</h2>
      <p class="rv d1">Un univers sonore qui rend votre marque reconnaissable.</p>
      <ul class="l rv d2"><li>Identité sonore et branding sonore</li><li>Jingles et habillage</li><li>Musique d’événement et de communication</li></ul>
      <p class="seen rv d2"><b>Vu pour :</b> SNKA 2026 · Corlay 60 ans · Vinci Group · GNA Assurances · THOG Agency · BBL Energy Drink</p>
    </div>
    """ + photo("illus-cordes", "Illustration : cordes de piano et ondes sonores", "", "Illustration · l’univers sonore d’une marque") + """
  </div>

  <div class="split" id="artistes"><span class="ghost" aria-hidden="true">ARTISTES</span>
    <div>""" + ico("mic") + """<div class="cue rv">Canal 03</div><h2 class="rv d1">Artistes</h2>
      <p class="rv d1">Un accompagnement de la création à la production.</p>
      <ul class="l rv d2"><li>Production et arrangement</li><li>Direction artistique</li><li>Structuration de projets musicaux</li></ul>
      <p class="seen rv d2"><b>Collaborations :</b> GapC · Etser Emmanuel · Bloom Trappers · Morijah</p>
    </div>
    """ + photo("ed1-percussions", "Musiciens lors de BOMLAAH, balafon et percussions", "", "Les musiciens de l’édition 1") + """
  </div>
</div></section>

<section class="sec alt methode" id="methode"><div class="wrap">
  <div class="cue rv">Notre méthode</div>
  <h2 class="rv d1">De l’idée au <em>master final.</em></h2>
  <div class="bande-son" aria-hidden="true"><span></span></div>
  <ol class="chaine">
    <li class="temps"><div class="ecran" aria-hidden="true"><div class="v v-ecoute"><i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i><i style="--i:3"></i><b></b></div></div><span class="rang" aria-hidden="true">01</span><h3>Écoute</h3><p>Votre besoin, votre public, votre univers.</p></li>
    <li class="temps"><div class="ecran" aria-hidden="true"><svg class="v v-partition" viewBox="0 0 210 120"><path class="ligne" d="M6 34H204" pathLength="1" style="--i:0"/><path class="ligne" d="M6 48H204" pathLength="1" style="--i:1"/><path class="ligne" d="M6 62H204" pathLength="1" style="--i:2"/><path class="ligne" d="M6 76H204" pathLength="1" style="--i:3"/><path class="ligne" d="M6 90H204" pathLength="1" style="--i:4"/><g class="note" style="--i:0"><ellipse cx="34" cy="62" rx="8" ry="6" transform="rotate(-20 34 62)"/><path d="M41 60V28"/></g><g class="note" style="--i:1"><ellipse cx="68" cy="50" rx="8" ry="6" transform="rotate(-20 68 50)"/><path d="M75 48V16"/></g><g class="note" style="--i:2"><ellipse cx="104" cy="70" rx="8" ry="6" transform="rotate(-20 104 70)"/><path d="M111 68V36"/></g><g class="note" style="--i:3"><ellipse cx="140" cy="42" rx="8" ry="6" transform="rotate(-20 140 42)"/><path d="M147 40V8"/></g><g class="note" style="--i:4"><ellipse cx="176" cy="56" rx="8" ry="6" transform="rotate(-20 176 56)"/><path d="M183 54V22"/></g></svg></div><span class="rang" aria-hidden="true">02</span><h3>Proposition</h3><p>Une direction sonore et un devis clair.</p></li>
    <li class="temps"><div class="ecran" aria-hidden="true"><div class="v v-eq"><i style="--i:0;--h:35%"></i><i style="--i:1;--h:93%"></i><i style="--i:2;--h:66%"></i><i style="--i:3;--h:76%"></i><i style="--i:4;--h:88%"></i><i style="--i:5;--h:48%"></i><i style="--i:6;--h:95%"></i><i style="--i:7;--h:54%"></i><i style="--i:8;--h:85%"></i><i style="--i:9;--h:81%"></i><i style="--i:10;--h:60%"></i><i style="--i:11;--h:94%"></i><i style="--i:12;--h:41%"></i></div></div><span class="rang" aria-hidden="true">03</span><h3>Création</h3><p>Composition, enregistrement, arrangements.</p></li>
    <li class="temps"><div class="ecran" aria-hidden="true"><div class="v v-master"><div class="vinyle"><i></i></div><div class="couv"><span>MASTER</span><small>MYLL</small></div></div></div><span class="rang" aria-hidden="true">04</span><h3>Livraison</h3><p>Mixage, master et fichiers prêts à diffuser.</p></li>
  </ol>
</div></section>
""" + BANDE + foot()

# =============== PROJETS ===============
PAGES["projets.html"] = head(
    "Nos projets — MYLL Production",
    "BOMLAAH, ciné-concert ivoirien, et Ambe Kele : les projets portés par MYLL Production.",
    "projets.html",
) + pheadi("Nos projets", "Ce que nous <em>portons.</em>",
           "Au-delà des commandes, MYLL Production porte des projets culturels qui font vivre la création ivoirienne.", "bomlaah-ensemble.jpg") + """
<section class="sec" style="padding-top:1rem;position:relative;overflow:hidden" id="bomlaah"><span class="ghost g-big" aria-hidden="true">BOMLAAH</span><div class="wrap">
  <div class="split">
    <div>
      <span class="puce">Ciné-concert · Édition 1 · 13 novembre 2026</span>
      <h2 class="rv">BOMLAAH</h2>
      <p class="rv d1">Première édition, au YELAM’S (Treichville, Abidjan) : cinq masterclass le matin avec sept experts, puis un ciné-concert où des courts métrages ivoiriens ont été joués en direct par treize musiciens sur une partition originale.</p>
      <p class="rv d1">Un événement MYLL Production, en coproduction avec YELAM’S Créative et avec le soutien du Ministère de la Culture et de la Francophonie.</p>
      <div class="btns rv d2"><a class="btn plein" href="https://bomlaah.com" target="_blank" rel="noopener">Visiter bomlaah.com ↗</a><a class="btn" href="https://bomlaah.com/edition-1/" target="_blank" rel="noopener">Revivre l’édition 1 ↗</a></div>
    </div>
    """ + photo("bomlaah-ensemble", "L’ensemble réuni sur la scène de BOMLAAH", "") + """
  </div>
  <div class="stats rv" style="margin-top:3rem"><div><b>5</b><span>masterclass</span></div><div><b>72</b><span>participants aux masterclass</span></div><div><b>13</b><span>musiciens en live</span></div><div><b>180</b><span>spectateurs au ciné-concert</span></div></div>

  <div class="cue rv" style="margin-top:4rem">Les courts métrages du ciné-concert</div>
  <div class="film rv" style="margin-top:1rem">
    <figure><img src="img/film-kids-see-ghosts.jpg" alt="Image du court métrage Kids See Ghosts" width="1280" height="720" loading="lazy"><figcaption><b>Kids See Ghosts</b>Un film de Daniel Thalmas</figcaption></figure>
    <figure><img src="img/film-point-de-non-retour.jpg" alt="Image du court métrage Point de non retour" width="1280" height="634" loading="lazy"><figcaption><b>Point de non retour</b>Joué en direct par les musiciens</figcaption></figure>
  </div>

  <div class="cue rv" style="margin-top:4rem">La soirée en images</div>
  <div class="mosaic rv" style="margin-top:1rem">
    <figure class="a"><img src="img/bomlaah-scene.jpg" alt="La scène de BOMLAAH" width="1500" height="1000" loading="lazy"></figure>
    <figure class="b"><img src="img/ed1-salle.jpg" alt="Le public dans la salle" width="1500" height="1000" loading="lazy"></figure>
    <figure class="b"><img src="img/bomlaah-cuivres.jpg" alt="Les cuivres de l’orchestre" width="1500" height="1000" loading="lazy"></figure>
    <figure class="c"><img src="img/bomlaah-public.jpg" alt="Le public de BOMLAAH" width="1500" height="1000" loading="lazy"></figure>
    <figure class="c"><img src="img/ed1-panel.jpg" alt="Un panel d’intervenants" width="1500" height="1000" loading="lazy"></figure>
    <figure class="c"><img src="img/ed1-expert.jpg" alt="Un expert en masterclass" width="1500" height="1000" loading="lazy"></figure>
    <figure class="e"><img src="img/bomlaah-saluts.jpg" alt="Les saluts de fin de soirée" width="1500" height="1000" loading="lazy"></figure>
    <figure class="c"><img src="img/ed1-sourires.jpg" alt="Des spectateurs souriants" width="1500" height="1000" loading="lazy"></figure>
  </div>

  <div class="cue rv" style="margin-top:4rem">Les 13 musiciens de l’édition 1</div>
  <div class="musiciens rv">""" + MUS + """</div>
</div></section>

<section class="sec alt" id="esca"><div class="wrap split">
  """ + photo("affiche-esca", "Affiche de la masterclass musique de film et sound design à l’ESCA Ciné", "tall") + """
  <div>
    <span class="puce">Masterclass · 2 décembre 2026</span>
    <h2 class="rv">Musique de film &amp; sound design</h2>
    <p class="rv d1">« L’art de raconter en images : composition, orchestration et sound design. » Une masterclass animée par Illman Touré à l’ESCA Ciné (École Spécialisée de Cinéma et Audiovisuel), à Abidjan, pour échanger avec de futurs professionnels du cinéma.</p>
  </div>
</div></section>

<section class="sec" id="ambe-kele"><div class="wrap split rev">
  <div class="media vide rv"><div class="proj-img vide" style="border:0;width:100%;height:100%"><span>Visuel Ambe Kele<br>à ajouter</span></div></div>
  <div>
    <span class="puce gris">Projet</span>
    <h2 class="rv">Ambe Kele</h2>
    <p class="rv d1">[Présentation d’Ambe Kele à rédiger : nature du projet, date, partenaires.]</p>
  </div>
</div></section>
""" + BANDE + foot()

# =============== BANQUE DE SONS ===============
bars = "".join(f'<i style="--h:{h}px"></i>' for h in [10, 22, 34, 18, 40, 26, 14, 36, 20, 30, 12, 24, 38, 16, 28])
PAGES["banque-de-sons.html"] = head(
    "Banque de sons — MYLL Production",
    "La banque de sons de MYLL Production : jingles, ambiances et sons disponibles.",
    "banque-de-sons.html",
) + pheadi("Banque de sons", "Les sons <em>disponibles.</em>",
           "Écoutez les sons proposés par MYLL Production et contactez-nous pour les obtenir.", "illus-cordes.jpg") + f"""
<section class="sec" style="padding-top:1rem"><div class="wrap">
  <div id="filtres" class="filtres" role="group" aria-label="Filtrer par catégorie" hidden></div>
  <div id="sons" class="sons" aria-live="polite"></div>
  <div id="sons-vide" class="vide-etat rv">
    <div class="onde" aria-hidden="true">{bars}</div>
    <h3>La banque de sons arrive bientôt</h3>
    <p>Nous préparons la sélection des sons disponibles. En attendant, dites-nous ce que vous cherchez.</p>
    <div class="btns" style="justify-content:center"><a class="btn plein" href="{CONTACT}">Demander un son</a></div>
  </div>
</div></section>
""" + PIANO + foot()

# =============== CONFIANCE ===============
LOGOS = [
    ("ministere-culture-francophonie", "Ministère de la Culture et de la Francophonie"),
    ("cote-d-ivoire-cinema", "Côte d’Ivoire Cinéma"),
    ("yelams-couleur", "YELAM’S Créative"),
    ("majestic-cinema", "Majestic Cinéma"),
    ("efees", "EFEES"),
    ("yeshu-agency", "Yeshu Agency"),
    ("matoo", "Matoo"),
    ("booya-studios", "Booya Studios"),
]
lis = "".join(f'<li><img src="logos/{f}.png" alt="{a}" loading="lazy"></li>' for f, a in LOGOS)
MARQUES = ["GNA Assurances", "Vinci Group", "THOG Agency", "BBL Energy Drink", "MDA Thérapie", "SNKA", "BRVM", "Corlay"]
mq = "".join(f"<span>{m}</span>" for m in MARQUES)
PAGES["ils-nous-ont-fait-confiance.html"] = head(
    "Ils nous ont fait confiance — MYLL Production",
    "Les marques, institutions et structures culturelles qui ont collaboré avec MYLL Production et Illman Touré.",
    "ils-nous-ont-fait-confiance.html",
) + pheadi("Ils nous ont fait confiance", "Des partenaires <em>engagés.</em>",
           "Marques, institutions et structures culturelles avec lesquelles nous avons collaboré.", "ed1-salle.jpg") + f"""
<section class="sec" style="padding-top:1rem"><div class="wrap">
  <div class="cue rv">Marques et entreprises</div>
  <div class="marques rv">{mq}</div>

  <div class="cue rv" style="margin-top:3.5rem">Partenaires de BOMLAAH</div>
  <ul class="logos rv" style="margin-top:1.2rem">{lis}</ul>

  <div class="split" style="margin-top:4rem">
    {photo("bomlaah-ciel", "Le public pendant une masterclass de BOMLAAH", "")}
    <div>
      <div class="cue rv">Ensemble</div>
      <h2 class="rv d1">Une filière <em>qui se structure.</em></h2>
      <p class="rv d2">Du film institutionnel au long métrage, de la marque au festival, nous construisons des collaborations durables avec celles et ceux qui font vivre les industries culturelles et créatives.</p>
      <div class="btns rv d3"><a class="btn plein" href="{CONTACT}">Collaborer avec nous</a></div>
    </div>
  </div>
</div></section>
""" + foot()

# =============== CONTACT ===============
PAGES["contact.html"] = head(
    "Contact — MYLL Production",
    "Contactez MYLL Production à Abidjan pour un projet de musique de film, d’identité sonore ou de production artistique.",
    "contact.html",
) + pheadi("Contact", "Écrivons <em>ensemble.</em>",
           "Décrivez votre projet : nous vous répondons rapidement, sous 48 h.", "ed1-percussions.jpg") + """
<section class="sec" style="padding-top:1rem"><div class="wrap contact-g">
  <div class="rv">
    <figure class="portrait" style="margin-bottom:2.2rem"><img src="img/illman-toure.jpg" alt="Illman Touré dans son studio" width="1000" height="793" loading="lazy"><figcaption><b>Illman Touré</b><span>Fondateur · compositeur</span></figcaption></figure>
    <div class="ligne-c"><div><small>Ville</small>Abidjan, Côte d’Ivoire</div></div>
    <div class="ligne-c"><div><small>WhatsApp</small><a href="https://wa.me/2250102529724" target="_blank" rel="noopener">+225 01 02 52 97 24 ↗</a></div></div>
    <div class="ligne-c"><div><small>Réseaux</small><a href="https://www.instagram.com/_sir_heal" target="_blank" rel="noopener">Instagram ↗</a> · <a href="https://www.linkedin.com/in/illman-tour%C3%A9-973a52bb/" target="_blank" rel="noopener">LinkedIn ↗</a></div></div>
    <div class="ligne-c"><div><small>Nos sites</small><a href="https://bomlaah.com" target="_blank" rel="noopener">bomlaah.com ↗</a> · <a href="https://sir-heal.lovable.app/" target="_blank" rel="noopener">Sir Heal ↗</a></div></div>
  </div>
  <form id="contact-form" class="rv d1" novalidate>
    <label>Nom<input name="nom" autocomplete="name" required></label>
    <label>Structure (facultatif)<input name="structure" autocomplete="organization"></label>
    <label>Votre besoin
      <select name="besoin"><option>Cinéma</option><option>Entreprise</option><option>Artiste</option><option>Banque de sons</option><option>Autre</option></select>
    </label>
    <label>Message<textarea name="message" required></textarea></label>
    <p class="err" id="form-err" role="alert"></p>
    <button class="btn plein" type="submit">Envoyer via WhatsApp</button>
    <p class="note">Le message s’ouvre dans WhatsApp, rien n’est enregistré sur le site.</p>
  </form>
</div></section>
""" + foot()

# Le parcours : chaque page est une piste qui mène à la suivante
PARCOURS = [
    ("index.html", "Accueil", "Accueil", "img/illman-toure.jpg"),
    ("qui-sommes-nous.html", "Qui sommes-nous ?", "Maison", "img/ed1-salle.jpg"),
    ("services.html", "Nos services", "Services", "img/ed1-expert.jpg"),
    ("projets.html", "Nos projets", "Projets", "img/bomlaah-orchestre.jpg"),
    ("banque-de-sons.html", "Banque de sons", "Sons", "img/ed1-panel.jpg"),
    ("ils-nous-ont-fait-confiance.html", "Ils nous font confiance", "Merci", "img/ed1-sourires.jpg"),
    ("contact.html", "Contact", "Bonjour", "img/illman-toure.jpg"),
]


def parcours(html: str, page: str) -> str:
    i = [p[0] for p in PARCOURS].index(page)
    href, titre, mot, img = PARCOURS[(i + 1) % len(PARCOURS)]
    lettres = "".join(f'<span style="--k:{k}">{c}</span>' for k, c in enumerate(mot))
    dernier = i == len(PARCOURS) - 1
    surtitre = "Fin du parcours · réécouter" if dernier else f"Piste suivante · {i + 2:02d} / {len(PARCOURS):02d}"
    rail = "".join(
        f'<li><a href="{h}"{' aria-current="page"' if k == i else ""}><span>{n}</span><i></i></a></li>'
        for k, (h, n, _, _) in enumerate(PARCOURS)
    )
    suite = f"""<a class="suite" href="{href}">
  <span class="suite-cadre"><img src="{img}" alt="" width="1500" height="1000" loading="lazy"></span>
  <span class="suite-mot" aria-hidden="true">{lettres}</span>
  <span class="suite-txt"><small>{surtitre}</small><b>{titre} <em>→</em></b></span>
</a>
"""
    html = html.replace(BANDE, "")
    return html.replace("</main>", suite + "</main>\n<ol class=\"rail\" aria-label=\"Parcours du site\">" + rail + "</ol>", 1)


if __name__ == "__main__":
    for name, html in PAGES.items():
        (ROOT / name).write_text(parcours(html, name), encoding="utf-8")
    print("pages:", ", ".join(PAGES))
