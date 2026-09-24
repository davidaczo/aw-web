#!/usr/bin/env python3
"""
Kiszűri a valid email cimeket egy leads_*.csv fajlbol (Google Maps scraper
kimenete) es kiirja company,email,lang,name formatumban.

Hasznalat:
    python3 scripts/extract-valid-emails.py scripts/leads_zilah.csv scripts/contacts-zilah.csv
"""
import csv
import io
import re
import sys
from urllib.parse import urlparse

FREE_PROVIDERS = {
    'gmail.com', 'yahoo.com', 'yahoo.ro', 'outlook.com', 'hotmail.com',
    'hotmail.ro', 'live.com', 'icloud.com', 'protonmail.com', 'yandex.com',
    'mail.com',
}

EMAIL_RE = re.compile(r'^[A-Za-z0-9][A-Za-z0-9._%+-]{0,63}@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')


def domain_of_url(url):
    if not url:
        return None
    if not url.startswith('http'):
        url = 'http://' + url
    host = urlparse(url).netloc.lower()
    if host.startswith('www.'):
        host = host[4:]
    return host or None


def is_doubled_word(local):
    # pl. "contactcontact" -> "contact" ketszer egymas utan (scraper hiba)
    n = len(local)
    return n >= 6 and n % 2 == 0 and local[: n // 2] == local[n // 2 :]


def strip_scrape_artifacts(candidates):
    """
    A leads Emails mezoje tele van fel-scrapelt JS/HTML szemettel, mert az
    oldalak minifikalt kodjaban az "at" es "@" karaktert felcsereltek
    (obfuszkacio), pl. "data" -> "d@a", "location" -> "loc@ion". Ezen felul
    nehany konkret ismetlodo hiba-minta is elofordul, ezeket itt szurjuk ki
    meg azelott, hogy a domain-match/free-provider szabaly eldontene, hogy
    valid email-e:
      - egykarakteres local part (pl. "e@alse.ro")
      - ugyanaz a szo duplazva egymas utan (pl. "contactcontact@...")
      - szammal kezdodo local part, aminek a szam utani resze megegyezik egy
        masik, mar ismert local parttal ugyanazon a domainen (pl.
        "371office@x.ro" amikor "office@x.ro" is szerepel a listaban -
        tipikusan telefonszam/rendeles-azonosito odaragadasa scrapeleskor)
    """
    by_domain = {}
    for c in candidates:
        local, domain = c.split('@', 1)
        by_domain.setdefault(domain, set()).add(local)

    cleaned = []
    for c in candidates:
        local, domain = c.split('@', 1)
        if len(local) <= 1:
            continue
        if is_doubled_word(local):
            continue
        m = re.match(r'^\d+([a-z].*)$', local)
        if m and m.group(1) in by_domain.get(domain, ()):
            continue
        cleaned.append(c)
    return cleaned


def extract(rows):
    out_rows = []
    for r in rows:
        company = r['Company Name'].strip()
        website_domain = domain_of_url(r.get('Website', ''))
        raw = r.get('Emails', '')
        if not raw:
            continue
        candidates = [e.strip().lower() for e in raw.split(';') if e.strip()]
        candidates = [c for c in candidates if EMAIL_RE.match(c)]
        candidates = strip_scrape_artifacts(candidates)
        seen = set()
        for c in candidates:
            domain = c.split('@', 1)[1]
            ok = False
            if website_domain and (
                domain == website_domain
                or domain.endswith('.' + website_domain)
                or website_domain.endswith('.' + domain)
            ):
                ok = True
            elif domain in FREE_PROVIDERS:
                ok = True
            if ok and c not in seen:
                seen.add(c)
                out_rows.append((company, c))
    return out_rows


def main():
    if len(sys.argv) != 3:
        print(f"Hasznalat: {sys.argv[0]} <leads.csv> <contacts.csv>", file=sys.stderr)
        sys.exit(1)

    src, dst = sys.argv[1], sys.argv[2]
    with open(src, encoding='utf-8') as f:
        text = f.read().lstrip('﻿\r\n')
    rows = list(csv.DictReader(io.StringIO(text)))

    out_rows = extract(rows)

    with open(dst, 'w', encoding='utf-8', newline='') as f:
        w = csv.writer(f)
        w.writerow(['company', 'email', 'lang', 'name'])
        for company, email in out_rows:
            w.writerow([company, email, 'ro', ''])

    print(f"{len(out_rows)} sor kiirva: {dst}")


if __name__ == '__main__':
    main()