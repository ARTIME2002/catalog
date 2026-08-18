/*
  POOJA HANDICRAFTS — ACCESS PINS
  =========================================
  This file controls who sees which rate list on rates.html.

  Give each party their own PIN. When they open rates.html and type it in,
  they'll see only their own price column (never anyone else's).

  HOW TO CHANGE A PIN:
  Edit the number on the left (in quotes) below. Keep it unique per party.

  HOW TO ADD A 6TH (OR MORE) PARTY:
  1. Add a new key to RATE_LISTS in products.js, e.g. F: { label: "Party F", sub: "Rate List F" }
  2. Add a matching "F" price to every product's prices{} block in products.js
  3. Add a new line below, e.g. "9999": "F"

  IMPORTANT — READ THIS:
  This is a plain website with no server, so this PIN check happens inside
  the visitor's own browser. It stops people from casually clicking between
  party rate lists, but it is NOT strong security: all parties' prices are
  still present in the site's files that get sent to every visitor's browser
  in the background, so someone who opens their browser's developer tools
  could technically view them regardless of which PIN they enter (or without
  entering one at all). Treat this as a courtesy gate for trusted contacts,
  not a lock for sensitive numbers. If you need real protection — where a
  party genuinely cannot see another party's rate even with effort — you'd
  need a proper backend/login system instead of a static site like this one.
*/

const ACCESS_CODES = {
  "1111": "A",
  "2222": "B",
  "3333": "C",
  "4444": "D",
  "5555": "E"
};

if (typeof module !== "undefined") { module.exports = { ACCESS_CODES }; }
