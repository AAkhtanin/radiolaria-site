---
id: "radik-play"
route: "/radik/play/"
title: "Play with two friends"
visitor_question: "How do three people play Online Pizzeria?"
short_answer: "Play Online Pizzeria as the pizzeria, bank and customer. Follow one order paid in training GAME EUR."
genre: "Application guide"
sources: ["radik-green-21-3-guide", "radik-green-21-3-rehearsal", "radik-green-21-2-guide"]
related_pages: ["/radik/play/pizzeria/", "/radik/play/bank/", "/radik/play/customer/", "/radik/host/"]
updated_at: "2026-12-22"
---

<h2 id="play-current">One pizza. Three people. Three Macs.</h2>

Use **Green Cockpit 21.3-r05** for this earlier exercise. Each player needs a separate Mac installation. Keep the room code between the three of you.

<!-- pizzeria-actions -->

[Create or join a room](#create-or-join-a-room) · [Choose a role](#prior-room-guide)

<details>
<summary>Already using R8-RC3 en.1? Read the separate R8 room steps.</summary>

1. Open **Online Pizzeria**. One player chooses **Create room → Copy invitation code** and sends it privately to the other two.
2. The other two enter it under **Invitation code from another player** and select **Join with code**. Use **Check room** to see who is in. You have 40 minutes to gather.
3. When you are all in, choose different seats with **Join as Customer**, **Join as Bank** and **Join as Pizzeria**. Follow the prompts with fictional details and training money.

</details>

Before you show each other your screens, answer three questions. Has the bank debited the customer? Has the kitchen accepted the order? Which of those facts can you prove from your own seat?

[What three players saw when a reply went missing](/milestones/green-21-2-three-macs/#participant-views) · [Open a shop instead](/radik/download/#r8-shop)

<h2 id="prior-room-guide">Earlier room guide · Green Cockpit 21.3-r05</h2>

The steps and role guides below are for 21.3-r05. The R8 room steps above describe a different interface.

<a class="role-shortcut" href="#pizzeria">Pizzeria</a> · <a class="role-shortcut" href="#bank">Bank</a> · <a class="role-shortcut" href="#customer">Customer</a>

<h2 id="get-green" class="numbered-step"><span aria-hidden="true">1</span> Get the earlier 21.3-r05 release</h2>

[Find the archived 21.3-r05 build](/radik/download/#earlier-releases).

Extract the whole archive into a new writable folder. Keep your entire 21.2 installation for its history. In Finder, open **Mac_client → Open Green.command** and keep Terminal open while the app runs in your browser.

<h2 id="create-or-join-a-room" class="numbered-step"><span aria-hidden="true">2</span> Create or join a room</h2>

1. Each player selects an intended role on **Green home** in Green Cockpit to open the room screen.
2. Any one player selects **Create room → Copy invitation code** and privately sends the **same code** to the other two.
3. The other two paste it in **Invitation code from another player** and select **Join with code**. Keep the room screen open until Green Cockpit shows **3/3** and prepares the room.

<details>
<summary>If the room is still waiting</summary>

Enrollment has a **40-minute window**. Select **Check room** to check or resume a pending enrollment after reopening. If it expires, select **Return to room selection** and agree on a fresh code. Follow the displayed **Join by** and **round ends** for the prepared room.

</details>

<h2 id="take-your-role" class="numbered-step"><span aria-hidden="true">3</span> Take your role</h2>

Each participant selects **Join as Pizzeria**, **Join as Bank** or **Join as Customer**. Check your seat and **Connected**. The **3/3** counter counts enrolled installations. Claiming a seat and making ownership decisions are separate steps.

<h2 id="admit-the-players-and-agree-the-fee" class="numbered-step"><span aria-hidden="true">4</span> Make the owners’ decisions</h2>

1. **Pizzeria:** once all three seats are connected, select **Admit these players**. The kitchen and opening menu become available.
2. **Bank:** inspect the merchant-funded tariff, then select **Bank owner — Activate training tariff**. The opening example uses **2%**, minimum **0.10**, maximum **0.50 GAME EUR**.
3. **Pizzeria:** when the bank tariff is active, select **Accept merchant fee**.
4. **Customer:** select **Read current menu** to see the signed menu and prices. Only confirm an exact cart after the owners agree the terms.

<h3 id="pizzeria">Pizzeria</h3>

Wait for all seats, admit the players, then wait for the bank tariff and accept it. Check the kitchen ticket after payment. [Full pizzeria guide](/radik/play/pizzeria/).

<h3 id="bank">Bank</h3>

Wait for **Admit these players**, review and activate the tariff, then wait for the pizzeria to accept it. Compare the one customer debit with the seller share and fee. [Full bank guide](/radik/play/bank/).

<h3 id="customer">Customer</h3>

Read the signed menu when available. Prepare and inspect your cart. Wait for the bank and pizzeria before confirming it. [Full customer guide](/radik/play/customer/).

<h3 id="optional-model-assisted-price-proposal">Optional live question in any role</h3>

<!-- green-owner-question -->

<h2 id="place-the-first-order" class="numbered-step"><span aria-hidden="true">5</span> Place and inspect the first order</h2>

Enter this request in **What would you like to order?**.

<!-- green-copy-order -->

1. Read the current signed menu and select **Prepare training proposal**. The recorded 21.3 basket was one mushroom pizza at **14.25** and two lemonades at **2.50** each, totaling **19.25 GAME EUR**. Review the displayed basket and total before deciding. If terms change, decline it and review a fresh proposal.
2. To stop, select **Decline proposal**. To buy, wait for the bank and seller to agree the tariff, then select **Confirm exact training cart** once.
3. If the payment response is missing, select **Check original bank outcome** for this order. The bank may already have posted the debit.
4. After confirmed payment, select **Request kitchen ticket**. Note the order ID and ticket ID when the kitchen accepts.
5. Compare the same order across the three screens.

| Customer and bank | Pizzeria | Kitchen |
| --- | --- | --- |
| One debit **19.25**; wallet **80.00 → 60.75** | Gross **19.25**; seller share **18.86**; bank fee **0.39** | One ticket for that order |

These figures identify the recorded 21.3 purchase. The ticket records acceptance by the simulated kitchen. All amounts are training currency.

## Recover a missing reply and read history

If the connection drops, select **Reconnect to room** from the same installation. Inspect the original order and use **Check original bank outcome** for an uncertain payment before authorizing another purchase.

**Green home** changes screens while keeping your seat. **Leave world** closes the shared round, so agree with the other players before using it. Reconcile an uncertain payment while the room is reachable. If the customer explicitly chooses to leave the outcome unresolved, keep that uncertainty in the record.

To read a finished game, reopen the **same extracted copy**, open **Online Pizzeria** and select the **Open recorded … world …** button for that round. Compare the recorded order and ticket IDs. The same installations can reopen saved role answers and the original order after restart. Use **Download purchase trace** in history to read its recorded trace.

## After your first order

### Optional next exercise: new terms, same room

For this separate exercise, start with one mushroom pizza and **three** lemonades at the guide’s opening prices. The first exercise total is **21.75** with a **0.44** fee. After its first ticket:

1. Customer: select **Start another order in this world**.
2. Pizzeria: enter **14.60** in **New mushroom price (GAME EUR)**, select **Preview price**, review it and select **Confirm and publish menu**.
3. Bank: enter **3.00** in **Proposed merchant fee (%)**, select **Preview bank tariff**, review the bounds and select **Bank owner — Activate training tariff**.
4. Pizzeria: select **Accept merchant fee**. Customer: select **Read current menu** and prepare the same basket again.

The expected new total is **22.10**, with a capped fee of **0.50** and merchant share **21.60**. The first order retains its original terms. Record what your session actually produces on the [field sheet](/radik/assets/21.2/downloads/FIELD_SHEET_EN.md).

### Optional next exercise: swap roles

Finish the current round and use **Leave world**. One player creates a fresh room and shares its new code. Everyone joins using their existing installation and claims a different seat. For example: the former pizzeria becomes the customer, the former bank becomes the pizzeria, and the former customer becomes the bank. The owners approve the new round's participants and terms again.

## What the released record covers

<!-- green-rehearsal-overview -->

[Earlier 21.2 one-Mac report](/radik/assets/21.2/downloads/FIELD_REPORT_21_2.xml) · [Complete pinned 21.3 instructions](https://gitlab.com/radiolaria/radik/-/blob/3f3b8ba9d322313d555171f071d7787d49132c90/docs/public/online-pizzeria-21-3/ONLINE_GAME_EN.md) · [Room creator's guide](/radik/host/)
