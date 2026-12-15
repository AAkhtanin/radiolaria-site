---
id: "radik-download"
route: "/radik/download/"
title: "Download Green Cockpit for Mac"
visitor_question: "How do I download and launch Green Cockpit R8-RC3 en.1?"
short_answer: "Download the Green Cockpit R8-RC3 en.1 training preview for Apple silicon and request a signed price."
genre: "Application guide"
sources: ["radik-r8-en1-documentation_url", "radik-r8-en1-source_manifest_url", "radik-green-21-3-guide", "radik-green-21-3-rehearsal", "radik-green-21-2-guide"]
related_pages: ["/radik/play/", "/radik/host/"]
updated_at: "2026-12-15"
---

Can you still read a price after the listing disappears? Try it with a friend. You each need the regular Mac client and internet access. Searching for a listing and requesting a signed price require no OpenAI account or private server.

<!-- green-actions -->

[Download from GitLab](https://gitlab.com/api/v4/projects/88689830/packages/generic/radik-green/8.0.0-rc.3-en.1/Radik-Green-R8-RC3-Mac-arm64-en.1.tar.gz) · [Mac instructions](https://github.com/AAkhtanin/radiolaria-radik/blob/601eef215dd837c7902ffc91a43805bdae02d43d/docs/public/green-r8-rc3/MAC_EN.md)

Apple silicon · macOS 11 or later · Safari · Training preview · 32,244,300 bytes

Mac client SHA-256

`daf17b30d90b1e441d86f3198d62678b18f6511c4ae684e48b2c3d611ede190a`

The English documentation edition keeps the R8-RC3 programs and updates the guides. [Original bilingual release](https://github.com/AAkhtanin/radiolaria-radik/releases/tag/green-r8-rc3).

<!-- green-release-links -->

[Local Mac checksum](/radik/assets/r8-rc3-en.1/RELEASE_SHA256SUMS.txt) · [Release metadata (JSON)](/radik/assets/r8-rc3-en.1/GREEN_R8_RC3_EN1_RELEASE.json)

## First launch

<h3 id="open-green">Your first signed price</h3>

1. Extract the whole client into a new writable folder. Open **Green RC1 → Mac_client → Open Green.command**. Keep Terminal open while Safari starts. Review the terms in **Personal Green**. The initial installation policy lasts 14 days.
2. One person uses **Find or publish a service** to list a fictional item and shares one distinctive search word. Public listings expire within an hour and do not renew automatically. Leave the seller running.
3. The other person opens **Find or publish a service**, checks the words to share, and selects **Search directory**. Pick the seller, then **Read signed offer**. The directory finds a listing. The seller answers the price request.
4. After the seller confirms withdrawal, search again. Reopen **Saved answers on this device** from the same installation to compare the previous quote with the new search.

A quote leaves stock unchanged and creates no order, payment or reservation. Use fictional data and GAME EUR. Keep your installation folder private. The Mac software has no Apple notarization. If macOS blocks launch, stop and keep its protections enabled.

## Check the download

### Choose a package

| Package | Downloads | Use |
| --- | --- | --- |
| Regular Mac client | [GitHub](https://github.com/AAkhtanin/radiolaria-radik/releases/download/green-r8-rc3-en.1/Radik-Green-R8-RC3-Mac-arm64-en.1.tar.gz) · [GitLab](https://gitlab.com/api/v4/projects/88689830/packages/generic/radik-green/8.0.0-rc.3-en.1/Radik-Green-R8-RC3-Mac-arm64-en.1.tar.gz) | Search, post a listing or join a training game |
| Linux ARM64 service | [GitHub](https://github.com/AAkhtanin/radiolaria-radik/releases/download/green-r8-rc3-en.1/Radik-Green-R8-RC3-Linux-arm64-en.1.tar.gz) · [GitLab](https://gitlab.com/api/v4/projects/88689830/packages/generic/radik-green/8.0.0-rc.3-en.1/Radik-Green-R8-RC3-Linux-arm64-en.1.tar.gz) | Host a seller using Docker, systemd and a separate image |
| Mac Owner | [GitHub](https://github.com/AAkhtanin/radiolaria-radik/releases/download/green-r8-rc3-en.1/Radik-Green-R8-RC3-Mac-Owner-arm64-en.1.tar.gz) · [GitLab](https://gitlab.com/api/v4/projects/88689830/packages/generic/radik-green/8.0.0-rc.3-en.1/Radik-Green-R8-RC3-Mac-Owner-arm64-en.1.tar.gz) | Manage that Linux seller on Apple silicon with macOS 14 or later |
| Full ZIP | [GitHub](https://github.com/AAkhtanin/radiolaria-radik/releases/download/green-r8-rc3-en.1/Radik-Green-R8-RC3-Full-en.1.zip) · [GitLab](https://gitlab.com/api/v4/projects/88689830/packages/generic/radik-green/8.0.0-rc.3-en.1/Radik-Green-R8-RC3-Full-en.1.zip) | Extract and open `START_EN.html` to choose a platform and read offline guides |
| SHA256SUMS | [GitHub](https://github.com/AAkhtanin/radiolaria-radik/releases/download/green-r8-rc3-en.1/SHA256SUMS) · [GitLab](https://gitlab.com/api/v4/projects/88689830/packages/generic/radik-green/8.0.0-rc.3-en.1/SHA256SUMS) | Check the four named downloads |

[Linux prerequisites and full setup instructions](https://github.com/AAkhtanin/radiolaria-radik/blob/601eef215dd837c7902ffc91a43805bdae02d43d/docs/public/green-r8-rc3/LINUX_EN.md) · [Mac assistant guide](https://github.com/AAkhtanin/radiolaria-radik/blob/601eef215dd837c7902ffc91a43805bdae02d43d/docs/public/green-r8-rc3/ASSISTANT_EN.txt) · [Owner assistant guide](https://github.com/AAkhtanin/radiolaria-radik/blob/601eef215dd837c7902ffc91a43805bdae02d43d/docs/public/green-r8-rc3/OWNER_ASSISTANT_EN.txt)

The release team checked local Mac Home startup and shutdown, Linux ARM64 in isolation, and the Mac Owner window through an isolated test channel. The two-Mac field observation used the original RC3.

The RC1 and RC2 folder names identify the client and server components in this RC3 release. A Linux service can keep running with the owner window closed. A server restart requires the administrator to start the service manually. Active listings have their own expiry.

[See what happened on two Macs](/milestones/green-r8-rc3-two-macs/) · [Explore the separate Gutenberg research study](/milestones/gutenberg-ninth-box/)

## Earlier releases

<!-- earlier-green-links -->

[Published 21.3 report](https://github.com/AAkhtanin/radiolaria-radik/blob/3f3b8ba9d322313d555171f071d7787d49132c90/docs/public/online-pizzeria-21-3/REPORT.xml). Keep a previous installation intact. Use a new folder for this training preview.

## Connection requirements

These room instructions belong to Green Cockpit 21.3-r05.

<details>
<summary>Network and room guidance</summary>

The online game uses outbound **HTTPS (TCP 443)** and the hosted player gateway on **TCP 2443**. Green Cockpit handles room enrollment and connection setup. If a managed network blocks the gateway, record the connection error and check its policy with the administrator.

Any role can create the room. Start enrollment when everyone is ready: it has a **40-minute window**. Use **Check room** to resume pending enrollment, and follow **Join by** and **round ends** once connected. [Room steps and recovery](/radik/play/#create-or-join-a-room).

The ordinary training purchase requires no model sign-in. A fresh model question requires the owner’s own session and permission. For local exploration, open **Oil Station**, **Warehouse** or **New task with files** from Green home. [Local workspace guide](/radik/local/).

</details>

## Published rehearsal

The records below concern earlier editions of Green Cockpit.

<!-- green-rehearsal-overview -->

The [earlier one-Mac rehearsal report](/radik/assets/21.2/downloads/FIELD_REPORT_21_2.xml) remains separate. A guest’s first launch on a new Mac, a new guest network and a separate owner account remain specific field checks.

<!-- commercial-contact -->
