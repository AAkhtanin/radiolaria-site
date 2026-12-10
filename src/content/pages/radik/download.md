---
id: "radik-download"
route: "/radik/download/"
title: "Download Green Cockpit for Mac"
visitor_question: "How do I download and launch Green Cockpit 21.3-r05?"
short_answer: "Extract the archive, open Mac_client and double-click Open Green.command."
genre: "Application guide"
sources: ["radik-green-21-3-guide", "radik-green-21-3-rehearsal", "radik-green-21-2-guide"]
related_pages: ["/radik/play/", "/radik/host/"]
updated_at: "2026-12-03"
---

<p class="guide-meta"><!-- green-metadata --></p>

<!-- green-actions -->

## First launch

<ol class="launch-steps">
<li><h3>Download and extract</h3><p>All players download the same archive. Extract it into a <strong>new writable folder</strong> on each Mac. If your browser already extracted it, keep the complete folder. Keep the entire earlier 21.2 installation, including its keys and history, to reopen its recorded games.</p></li>
<li><h3 id="open-green">Open Green Cockpit</h3><p>In Finder, open <strong>Mac_client → Open Green.command</strong>. The local app opens in your browser. Leave its Terminal window open.</p></li>
<li><h3>Choose what to try</h3><p><a href="/radik/play/">Play with two friends</a>, or <a href="/radik/local/#follow-the-stock-count-from-27-to-19-in-warehouse">explore the recorded Warehouse example</a> on your own.</p></li>
</ol>

<details>
<summary>If macOS blocks the launcher</summary>

[Verify the download against the checksum](#check-the-download). A managed Mac may need its administrator to authorize the app. Guest first-launch behavior for 21.3 remains a field check.

</details>

## Check the download

<details>
<summary>Archive, SHA-256, pinned download and source map</summary>

<!-- green-install-details -->

[First-launch instructions on GitHub](https://github.com/AAkhtanin/radiolaria-radik/blob/9612f3a02ddf6bdffc51a33bb940a77b365d2ae2/docs/public/online-pizzeria-21-3/README.md) · [Published 21.3 report](https://github.com/AAkhtanin/radiolaria-radik/blob/3f3b8ba9d322313d555171f071d7787d49132c90/docs/public/online-pizzeria-21-3/REPORT.xml)

</details>

## Connection requirements

<details>
<summary>Network and room guidance</summary>

The online game uses outbound **HTTPS (TCP 443)** and the hosted player gateway on **TCP 2443**. Green Cockpit handles room enrollment and connection setup. If a managed network blocks the gateway, record the connection error and check its policy with the administrator.

Any role can create the room. Start enrollment when everyone is ready: it has a **40-minute window**. Use **Check room** to resume pending enrollment, and follow **Join by** and **round ends** once connected. [Room steps and recovery](/radik/play/#create-or-join-a-room).

The ordinary training purchase requires no model sign-in. A fresh model question requires the owner’s own session and permission. For local exploration, open **Oil Station**, **Warehouse** or **New task with files** from Green home. [Local workspace guide](/radik/local/).

</details>

## Published rehearsal

<!-- green-rehearsal-overview -->

The [earlier one-Mac rehearsal report](/radik/assets/21.2/downloads/FIELD_REPORT_21_2.xml) remains separate. A guest’s first launch on a new Mac, a new guest network and a separate owner account remain specific field checks.

<!-- commercial-contact -->
