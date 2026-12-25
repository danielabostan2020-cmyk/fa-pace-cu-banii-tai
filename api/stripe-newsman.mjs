// Legătura Stripe → Newsman, pentru orice eveniment sau produs vândut prin linkuri de plată Stripe.
//
// Cum funcționează:
//   1. Cineva plătește printr-un link de plată Stripe (de ex. VIP-ul atelierului).
//   2. Stripe trimite aici evenimentul „checkout.session.completed”.
//   3. Verificăm semnătura (ca nimeni altcineva să nu poată trimite date false).
//   4. Punem cumpărătoarea (prenume + email) în lista sau listele Newsman ale acelui produs.
//
// Pentru un eveniment nou NU se schimbă codul: în Stripe, la linkul de plată, adaugi în „Metadata”
//   cheia  newsman_list_ids  cu ID-ul listei (sau mai multe, separate prin virgulă, ex. 18127,18200).
// Ca rezervă, ID-urile se pot pune și în tabelul LISTE_DUPA_LINK de mai jos (după ID-ul linkului, plink_...).
//
// Setări (Vercel → Project → Settings → Environment Variables), puse de Daniela, nu scrise în cod:
//   STRIPE_WEBHOOK_SECRET  = whsec_...   (din Stripe → Developers → Webhooks, după ce adaugi adresa acestui fișier)
//   NEWSMAN_USER_ID        = ID-ul de utilizator Newsman
//   NEWSMAN_API_KEY        = cheia API Newsman

import crypto from 'node:crypto';

// Rezervă, dacă linkul de plată nu are metadata. Cheie: ID-ul linkului Stripe (plink_...).
const LISTE_DUPA_LINK = {
  // Atelier „Cine aleg să devin?” · Ediția 2027 · VIP (97 lei): lista atelierului + lista VIP.
  plink_1UpRo5K7uRyyAGMw5QkI1SQs: ['18127', '18142'],
};

const NEWSMAN_API = 'https://ssl.newsman.app/api/1.2/rest';
const TOLERANTA_SECUNDE = 300; // Stripe recomandă 5 minute.

function verificaSemnaturaStripe(corp, antet, secret) {
  if (!antet || !secret) return false;
  const parti = Object.fromEntries(
    antet.split(',').map((p) => p.split('=')).filter((p) => p.length === 2)
  );
  const t = parti.t;
  const semnaturi = antet.split(',').filter((p) => p.startsWith('v1=')).map((p) => p.slice(3));
  if (!t || semnaturi.length === 0) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > TOLERANTA_SECUNDE) return false;
  const asteptat = crypto.createHmac('sha256', secret).update(`${t}.${corp}`, 'utf8').digest('hex');
  return semnaturi.some((s) => {
    const a = Buffer.from(s, 'hex');
    const b = Buffer.from(asteptat, 'hex');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
}

function listeleProdusului(sesiune) {
  const dinMetadata = (sesiune.metadata && sesiune.metadata.newsman_list_ids) || '';
  const ids = dinMetadata.split(',').map((s) => s.trim()).filter(Boolean);
  if (ids.length) return ids;
  return LISTE_DUPA_LINK[sesiune.payment_link] || [];
}

async function aboneazaInNewsman(listId, email, prenume, nume, props) {
  const url = `${NEWSMAN_API}/${process.env.NEWSMAN_USER_ID}/${process.env.NEWSMAN_API_KEY}/subscriber.saveSubscribe.json`;
  const corp = new URLSearchParams({
    list_id: String(listId),
    email,
    firstname: prenume,
    lastname: nume || '',
    ip: '127.0.0.1', // Stripe nu ne dă IP-ul cumpărătoarei.
  });
  for (const [k, v] of Object.entries(props)) corp.append(`props[${k}]`, v);
  const r = await fetch(url, { method: 'POST', body: corp });
  const text = await r.text();
  if (!r.ok) throw new Error(`Newsman ${r.status}: ${text.slice(0, 300)}`);
  return text;
}

export async function POST(request) {
  const corp = await request.text();
  if (!verificaSemnaturaStripe(corp, request.headers.get('stripe-signature'), process.env.STRIPE_WEBHOOK_SECRET)) {
    return new Response('Semnătură invalidă', { status: 400 });
  }

  const eveniment = JSON.parse(corp);
  if (eveniment.type !== 'checkout.session.completed') {
    return new Response('Ignorat', { status: 200 });
  }

  const sesiune = eveniment.data.object;
  if (sesiune.payment_status && sesiune.payment_status !== 'paid') {
    return new Response('Plata nu e finalizată', { status: 200 });
  }

  const email = sesiune.customer_details && sesiune.customer_details.email;
  const numeComplet = ((sesiune.customer_details && sesiune.customer_details.name) || '').trim();
  const [prenume, ...rest] = numeComplet.split(/\s+/);
  const liste = listeleProdusului(sesiune);

  if (!email || liste.length === 0) {
    console.warn('Fără email sau fără listă Newsman pentru sesiunea', sesiune.id, sesiune.payment_link);
    return new Response('Nimic de făcut', { status: 200 });
  }

  try {
    for (const listId of liste) {
      await aboneazaInNewsman(listId, email, prenume || '', rest.join(' '), {
        sursa: 'stripe',
        produs: (sesiune.metadata && sesiune.metadata.produs) || sesiune.payment_link || '',
      });
    }
  } catch (e) {
    console.error('Abonarea în Newsman a eșuat:', e);
    // 500 → Stripe reîncearcă singur în următoarele ore.
    return new Response('Eroare Newsman', { status: 500 });
  }

  return new Response('OK', { status: 200 });
}

// Răspuns simplu la deschiderea adresei în browser, ca să verificăm că funcția e pornită.
export function GET() {
  return new Response('Legătura Stripe → Newsman e pornită.', { status: 200 });
}
