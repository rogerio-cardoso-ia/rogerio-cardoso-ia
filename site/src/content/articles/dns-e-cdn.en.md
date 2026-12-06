---
title: "DNS and CDN: how a click finds the server"
description: "DNS translates the site's name into an address, and a CDN keeps copies of the site close to whoever visits it. Together they make the page fast worldwide and keep the storefront up when the server goes down."
cover: "name → address → nearby copy"
summary: ["DNS is the internet's phone book: it turns shop.com into an address. Your provider's resolver keeps the answer for a while (TTL), so only the first visit walks the whole path.", "A CDN keeps copies of the site in many places around the world. Each person is served by the nearest copy, and the server only works when the CDN doesn't have what was asked for.", "The rules: what's the same for everyone goes to the CDN, what belongs to each person (cart, balance) doesn't. And before switching servers, lower the TTL."]
---

You type shop.com and the page shows up. Before any pod, BFF or database does anything, two pieces have already done their job: **DNS**, which finds out where to go, and the **CDN**, which often answers without even calling the server.

## DNS: the internet's phone book

Computers find each other by numbers (the IP address). People remember names. DNS does the translation.

- **Resolver:** the first one the browser asks. It usually belongs to your internet provider, but it can be a public one, like 1.1.1.1 or 8.8.8.8. It keeps the answers it has already looked up.
- **Authoritative DNS:** holds the final answer for the domain. It's where you register "shop.com points to this address".
- **TTL:** how long the resolver may keep the answer. With a 300-second TTL, nobody asks the authoritative DNS again for 5 minutes.

That's why the first visit walks the whole path and the next ones are faster.

## CDN: copies close to the visitor

If the shop's server is in São Paulo, someone in Lisbon waits for the request to cross the ocean and back. A CDN solves this by keeping **copies of the site in many points around the world** (the edges).

- **HIT:** the edge had the copy and answered right away.
- **MISS:** the edge didn't have it, fetched it from the server (the origin), delivered it and kept it for the next visitor.

In the most common setup, the shop's DNS points to the CDN, not straight to the server. The CDN stands in front.

## What goes to the CDN, and what doesn't

- **Goes:** images, CSS, JavaScript, fonts, videos and pages that are the same for everyone. The `Cache-Control` header sent by the server decides how long a copy stays valid.
- **Doesn't go:** what belongs to each person, like the cart, balance and login data. That passes straight through the CDN to the server.

Getting this wrong is dangerous: if a page with personal data is cached on the CDN, the next visitor may see someone else's data. When in doubt, `Cache-Control: private` or `no-store`.

## Bonus: the CDN keeps the storefront up

- **Server down:** many CDNs can serve the last stored copy instead of an error. The storefront opens, and only what depends on the server is unavailable. The `stale-if-error` header is what allows this.
- **Traffic spike:** most requests stop at the edge. The server only gets a fraction.
- **Security:** the CDN usually absorbs flood attacks (DDoS) and handles the HTTPS certificate.

This site is an example: it's fully static and served from Cloudflare's edge, so almost nothing reaches a server.

## Watch out for

- **Server migration:** a few days before, lower the TTL (to 60 seconds, for example). That way, when you change the address, the whole world sees the change quickly. After the migration, raise it again.
- **Published and nothing changed:** the CDN still has the old copy. Either purge the cache or use versioned file names, like `app.3f9a.js`, that change on every release.
- **A DNS mistake takes everything down:** if DNS fails or points to the wrong place, nothing below it matters. Pick a reliable DNS provider and set up an alert for it.

## In practice

Two commands help you see the path:

```sh
# Where shop.com points, and the TTL of the answer
dig shop.com

# Did it come from the CDN? Look for cache headers, like Age, Cache-Control and a HIT or MISS status
curl -sI https://shop.com/logo.png
```

The name of the HIT or MISS header changes from CDN to CDN. On Cloudflare, for example, it's `cf-cache-status`.

---

**References:** [What is DNS, Cloudflare](https://www.cloudflare.com/learning/dns/what-is-dns/); [DNS server types, Cloudflare](https://www.cloudflare.com/learning/dns/dns-server-types/); [What is a CDN, Cloudflare](https://www.cloudflare.com/learning/cdn/what-is-a-cdn/); [RFC 5861: stale-if-error and stale-while-revalidate](https://www.rfc-editor.org/rfc/rfc5861).
