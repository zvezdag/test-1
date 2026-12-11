# Portofoli — Aplikacione & Video Kreative

Faqe portofoli për të gjetur punë online: aplikacionet (Flota, etj.), videot, shërbimet dhe kontakti.

## Si ta ndryshosh
Gjithçka ndryshohet te **`js/data.js`**:
- `brand`, `email`, `whatsapp`, `socials`: emri dhe kontaktet e tua
- `apps`: aplikacionet. Për foto reale, vendos screenshot-in te `assets/img/` dhe shkruaj `image: "assets/img/flota.png"`
- `videos`: për çdo video vendos `youtube: "ID"` (p.sh. nga `https://youtu.be/ABC123` merr `ABC123`) ose `file: "assets/videos/emri.mp4"`

## Si ta hapësh lokalisht
Hap `index.html` në shfletues.

## Si ta publikosh online (falas)
**Netlify:** tërhiq dosjen te https://app.netlify.com/drop. Edhe formulari i kontaktit funksionon vetë atje.
**GitHub Pages:** Settings → Pages → zgjidh branch-in.
