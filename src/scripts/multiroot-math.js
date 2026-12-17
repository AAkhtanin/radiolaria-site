// Published Green 21.2 sale files as UTF-8 strings. Export lists cover these four documents only.
// Source: https://github.com/AAkhtanin/radiolaria-radik/tree/337755fffa2a02b84d94510eaa399f3c962b369a/docs/public/evidence/green-21-2-field-drs
globalThis.MRRecords = {
  "publicKeys": {
    "bank": {
      "root": "root:radik:game_bank",
      "key_id": "ca06100b7355254b1b33dcee4d5f3bdb582d0daa12113ecc19f5715566245e7d",
      "ed25519_public_hex": "4dc39b2b935c7d8176604b497420088c750e9c64fa5487e7a355ef81beda51b6"
    },
    "kitchen": {
      "root": "root:radik:pizzeria",
      "key_id": "f8d22bca1908b766856433abdf1b6bd4bf8795e92b388e526d2b5471b636e040",
      "ed25519_public_hex": "47f57702b2194b1a12380d5fe8e597172bf9a9b208d55570c89a9c4625c93005"
    }
  },
  "exports": {
    "C": {
      "bank-statement.json": "2940c4b65c76449f94fdb09b4a3bb0feb9abf608d5b7e6a94f2f2ee1988237f8",
      "kitchen-ticket.json": "010d5daead20d07b535e8915e1573e92a55607bf1010a7790ba3c02da542c552",
      "order.json": "7a4dc4865c41e87e61951cebf754b61cc634625cc7c7e06e5bbc1601eb5de1ff"
    },
    "P": {
      "bank-statement.json": "2940c4b65c76449f94fdb09b4a3bb0feb9abf608d5b7e6a94f2f2ee1988237f8",
      "bank-settlement.json": "3b899c4a6e71ac668c335382a6e746591082999a0f728e0d15c7e548ccdce763",
      "kitchen-receipt.json": "010d5daead20d07b535e8915e1573e92a55607bf1010a7790ba3c02da542c552",
      "order.json": "7a4dc4865c41e87e61951cebf754b61cc634625cc7c7e06e5bbc1601eb5de1ff"
    },
    "B": {
      "bank-settlement.json": "3b899c4a6e71ac668c335382a6e746591082999a0f728e0d15c7e548ccdce763",
      "bank-statement.json": "2940c4b65c76449f94fdb09b4a3bb0feb9abf608d5b7e6a94f2f2ee1988237f8"
    }
  },
  "documents": {
    "O": "{\"amount_minor\":2175,\"bank\":\"root:radik:game_bank\",\"cart_sha256\":\"c07ba60f56968b75f338d4413caf6a44f4e150bdc9b86a943c3b9a502d6e0d2d\",\"confirmed_at\":1796299615,\"consumed_work_ref\":\"work_results:c063f4a8ae738037f28c3997b8ffd63ce67038ca2cafb6db2e749f57ac89209c\",\"currency\":\"GAME_EUR\",\"draft_id\":\"draft:776ef40bc9062aea22b23c2b3598e807b4701bd0006ffd6172bcea7a9e00c546\",\"draft_sha256\":\"4cc5ae7766fe65ba375544f4fcc97d96e034d187c92c28217d0ee93da41a9194\",\"intent_id\":\"gameintent:b1b64020c78ddd5ac75fcbf3499c7e72\",\"lines\":[{\"amount_minor\":750,\"item\":\"lemonade\",\"quantity\":3,\"unit_price_minor\":250},{\"amount_minor\":1425,\"item\":\"mushroom\",\"quantity\":1,\"unit_price_minor\":1425}],\"offer_body_sha256\":\"1ce54f00215e7828a3c893d446c99f7877dc2a07978ba647f9e9c9d384281312\",\"offer_pointer_ref\":\"g5pointer:bef9628f2d7f954aed968ea2a02aba13275f786d82544643ca90449ac7ce4978\",\"order_id\":\"gameorder:13702497cbd6afd759c485fd2c7f173f0fdd5b007804505bb3c5df8cee52b714\",\"payee\":\"root:radik:pizzeria\",\"payer\":\"root:radik:customer\",\"run_id\":\"portable:7920706dbb884b4db8b8ec094fcfcdc9\",\"source_revision\":2,\"valid_until\":1796299647,\"version\":\"green.shared_world_cart_order.v01\"}",
    "S": "{\"commitment\":{\"artifact_hash\":\"24f8ed54103666fe89c014bdffa3a494c1f23692b96c9ccebcc207a07bf7f241\",\"commitment_id\":\"g5commit:800073aedd7fc4c9655e7cb93f847519e07ee456af2f21c4645fefdee6a2b88d\",\"commitment_scope\":\"gate5:CHECKOUT_MERCHANT_STATEMENT:v01\",\"commitment_version\":\"v0.1\",\"key_id\":\"ca06100b7355254b1b33dcee4d5f3bdb582d0daa12113ecc19f5715566245e7d\",\"manifest_hash\":\"8999d1bd5544d02f8c1a9d4b0cdcbe99dd3717b516fb635757c4815f5aa85ca1\",\"owner_root_id\":\"root:radik:game_bank\",\"transaction_id\":\"transaction:gate5:reference\"},\"signature\":{\"algorithm\":\"Ed25519\",\"commitment_hash\":\"39c8f1911d29fea39caf9bdc06b37edf848294c1339ca58fc8d6bbf3b323fdcb\",\"commitment_id\":\"g5commit:800073aedd7fc4c9655e7cb93f847519e07ee456af2f21c4645fefdee6a2b88d\",\"key_id\":\"ca06100b7355254b1b33dcee4d5f3bdb582d0daa12113ecc19f5715566245e7d\",\"owner_root_id\":\"root:radik:game_bank\",\"signature_hex\":\"fa93f15ca16c3e08cd960510c67ea96406fe7367d5cb85c25b4f26ff1d197f660e64cde86326d260395d1794ed3c52f1a47e0fdfca055c312ef64161ed9a9a0d\",\"signature_version\":\"v0.1\",\"transaction_id\":\"transaction:gate5:reference\"},\"value\":{\"amount_minor\":2175,\"audience\":\"root:radik:pizzeria\",\"currency\":\"GAME_EUR\",\"issuer\":\"root:radik:game_bank\",\"offer_body_sha256\":\"1ce54f00215e7828a3c893d446c99f7877dc2a07978ba647f9e9c9d384281312\",\"offer_pointer_ref\":\"g5pointer:bef9628f2d7f954aed968ea2a02aba13275f786d82544643ca90449ac7ce4978\",\"opaque_reference\":\"checkoutref:3b3b46e5c64661aeed65add6bb9de1fb540b18eedfc0f08d729e43eeb61c9079\",\"order_id\":\"gameorder:13702497cbd6afd759c485fd2c7f173f0fdd5b007804505bb3c5df8cee52b714\",\"order_sha256\":\"7a4dc4865c41e87e61951cebf754b61cc634625cc7c7e06e5bbc1601eb5de1ff\",\"payee\":\"root:radik:pizzeria\",\"payer\":\"root:radik:customer\",\"purpose\":\"MERCHANT_PAYMENT_DISPOSITION\",\"receipt_id\":\"merchantstatement:f0d54d9a8d0a2b66ae6ab1aa2d077c6cd8ae5a4c8be58bbfdd41d62c99038e9f\",\"run_id\":\"portable:7920706dbb884b4db8b8ec094fcfcdc9\",\"source_revision\":2,\"state\":\"POSTED\",\"version\":\"green.checkout_merchant_statement.v01\"}}",
    "T": "{\"commitment\":{\"artifact_hash\":\"29947726c877d9160c1cb0106d6ad1277ef2686a9c83f5511cda7863b7e8a9b9\",\"commitment_id\":\"g5commit:dbdb664cb5108b1a11e51fc5c4816171b89526c5e90c19c75bf6220e47c50805\",\"commitment_scope\":\"gate5:CHECKOUT_KITCHEN_RECEIPT:v01\",\"commitment_version\":\"v0.1\",\"key_id\":\"f8d22bca1908b766856433abdf1b6bd4bf8795e92b388e526d2b5471b636e040\",\"manifest_hash\":\"7a4dc4865c41e87e61951cebf754b61cc634625cc7c7e06e5bbc1601eb5de1ff\",\"owner_root_id\":\"root:radik:pizzeria\",\"transaction_id\":\"transaction:gate5:reference\"},\"signature\":{\"algorithm\":\"Ed25519\",\"commitment_hash\":\"01d7dde57b290989f95267a773cfbf3f6accd6538668dbba856d9b4bb8f7b26e\",\"commitment_id\":\"g5commit:dbdb664cb5108b1a11e51fc5c4816171b89526c5e90c19c75bf6220e47c50805\",\"key_id\":\"f8d22bca1908b766856433abdf1b6bd4bf8795e92b388e526d2b5471b636e040\",\"owner_root_id\":\"root:radik:pizzeria\",\"signature_hex\":\"366380d1e81e219f4f3166a96742f523e2a44acb657c53fd28df94cef6471125061c71c9b9e8bbba1ac03f0d008b40cdf382e97ae0149cdae0874fffc3f5ef08\",\"signature_version\":\"v0.1\",\"transaction_id\":\"transaction:gate5:reference\"},\"value\":{\"amount_minor\":2175,\"audience\":\"root:radik:customer\",\"bank_receipt_ref\":\"merchantstatement:f0d54d9a8d0a2b66ae6ab1aa2d077c6cd8ae5a4c8be58bbfdd41d62c99038e9f\",\"bank_receipt_sha256\":\"2940c4b65c76449f94fdb09b4a3bb0feb9abf608d5b7e6a94f2f2ee1988237f8\",\"cart_sha256\":\"c07ba60f56968b75f338d4413caf6a44f4e150bdc9b86a943c3b9a502d6e0d2d\",\"cooking\":false,\"currency\":\"GAME_EUR\",\"delivery\":false,\"draft_sha256\":\"4cc5ae7766fe65ba375544f4fcc97d96e034d187c92c28217d0ee93da41a9194\",\"effect_core_sha256\":\"c927598287f4481f28c1a33ecd7b847416a80d2ab658f73ac2c4d27d9d57a50c\",\"handover\":false,\"lines\":[{\"amount_minor\":750,\"item\":\"lemonade\",\"quantity\":3,\"unit_price_minor\":250},{\"amount_minor\":1425,\"item\":\"mushroom\",\"quantity\":1,\"unit_price_minor\":1425}],\"native_proof_sha256\":\"3b9761de71c8c18bde119f06df9785f5d3559d4492a2a9f6c28794bddb4f62ee\",\"native_receipt_ref\":\"effect_receipt_v01:9e09f0ec40e0eb3bc235b2a8a3f17255562e2f6a213c35ec2442a7181fb0425a\",\"order_id\":\"gameorder:13702497cbd6afd759c485fd2c7f173f0fdd5b007804505bb3c5df8cee52b714\",\"order_sha256\":\"7a4dc4865c41e87e61951cebf754b61cc634625cc7c7e06e5bbc1601eb5de1ff\",\"packet_ref\":\"acp_v02:2a6fd4a77566f6ef8c55fe21ae5bff440a20351b0ad76b9a4dda2184d2945b2d\",\"payee\":\"root:radik:pizzeria\",\"payer\":\"root:radik:customer\",\"receipt_id\":\"kitchenreceipt:f8c1fc66ba5f928bf7494c4126189a14e07161d7138586e706ee48eb75e16070\",\"root_decision_ref\":\"5b629290de4f21884d9642cee419e54bd81c06e178e2dd36050e752d27e4a78c\",\"simulated\":true,\"source_revision\":2,\"state\":\"TICKET_ISSUED\",\"ticket_id\":\"kitchenticket:fc06b3f1e15a86bdd36d6c136459059466217d221286cbf8ff1494dfa8256511\",\"version\":\"green.checkout_kitchen_cart_receipt.v02\"}}",
    "F": "{\"commitment\":{\"artifact_hash\":\"1d01ffd086a09c7cb1d8d26f8ba0c5a0db7298d3930cc85a5eaf58b5b0f7c93f\",\"commitment_id\":\"g5commit:1294cd6d2a883d0b32da10bb54d5143ee1998cf4cd522e3e027d96691261f28a\",\"commitment_scope\":\"gate5:MERCHANT_TARIFF_SETTLEMENT:v01\",\"commitment_version\":\"v0.1\",\"key_id\":\"ca06100b7355254b1b33dcee4d5f3bdb582d0daa12113ecc19f5715566245e7d\",\"manifest_hash\":\"0f0ca7a9c152e56e07443c45c647252e7769535f51cdd8917b90f84cd88be054\",\"owner_root_id\":\"root:radik:game_bank\",\"transaction_id\":\"transaction:gate5:reference\"},\"signature\":{\"algorithm\":\"Ed25519\",\"commitment_hash\":\"572e03ae35c8a70978cd598d583122ce2779dc50b89467b608d6cd1f7016078c\",\"commitment_id\":\"g5commit:1294cd6d2a883d0b32da10bb54d5143ee1998cf4cd522e3e027d96691261f28a\",\"key_id\":\"ca06100b7355254b1b33dcee4d5f3bdb582d0daa12113ecc19f5715566245e7d\",\"owner_root_id\":\"root:radik:game_bank\",\"signature_hex\":\"c67a79077d5ade712b99d0577b39e387410b95160be75ac2a04a03763b653e112a6680dfea77a31c538366c8fdb8d936df554ee0472e83e996a611fcb115b408\",\"signature_version\":\"v0.1\",\"transaction_id\":\"transaction:gate5:reference\"},\"value\":{\"applied\":{\"acceptance_sha256\":\"67c336a3eda5899822a3a5624fe0ad2e829328d3b5b0afeb5eabb0e9f842f068\",\"activation_sha256\":\"4fb27f2d2857d9ef24cd06104a000482fb2b39ccddd4ea507f892e0dc8329097\",\"offer\":{\"bank\":\"root:radik:game_bank\",\"build\":\"771e594027c06fc18c7382f037c76f1c2036f8d075d73b37a79f65e9f5e1c53c\",\"issued_at\":1796299499,\"merchant\":\"root:radik:pizzeria\",\"terms\":{\"capped_at_gross\":true,\"currency\":\"GAME_EUR\",\"domain\":[1,8000],\"funding\":\"MERCHANT\",\"maximum_minor\":50,\"minimum_minor\":10,\"rate_bps\":200,\"rounding\":\"INTEGER_HALF_UP\",\"wasm_sha256\":\"b20c985ea8ba555537a2e24b1e31b849b68e58b6563932e2b9a6f414b72e96ea\"},\"valid_until\":1796306572,\"version\":\"green.bank.merchant_tariff.v03\",\"world\":\"portable:7920706dbb884b4db8b8ec094fcfcdc9\"}},\"currency\":\"GAME_EUR\",\"fee\":44,\"gross\":2175,\"native\":{\"admission\":\"capability_admission:8ca6f4a21ed2077be647e48f024408a8e08963fa0c9d6a07fc60a41b5aa00959\",\"fee\":44,\"gross\":2175,\"guest\":\"capability_result:b70513fb55eef7505bed8c6b69a226e0f8e5db6c0d606bdda1adfb0d15de393b\",\"module_sha256\":\"b20c985ea8ba555537a2e24b1e31b849b68e58b6563932e2b9a6f414b72e96ea\",\"net\":2131,\"order_sha256\":\"7a4dc4865c41e87e61951cebf754b61cc634625cc7c7e06e5bbc1601eb5de1ff\",\"parent\":\"capability_result:e7afe327e86d5576b3b9c88741d9dedbedf5863f535c2bc1fea4435684952293\",\"qualification\":\"9617d8f69ec9d3b544d369e6df58f2fa78600ad74560e962c7c916865aff328c\",\"revision\":\"work_revision:03bbbd6453ea20a8b416c732515cfe078946324127aee41dae282f92e14dcbe1\",\"task\":\"task:bank:settlement:7920706dbb884b4db8b8ec094fcfcdc9\"},\"net\":2131,\"order_id\":\"gameorder:13702497cbd6afd759c485fd2c7f173f0fdd5b007804505bb3c5df8cee52b714\",\"order_sha256\":\"7a4dc4865c41e87e61951cebf754b61cc634625cc7c7e06e5bbc1601eb5de1ff\",\"paid_statement_sha256\":\"2940c4b65c76449f94fdb09b4a3bb0feb9abf608d5b7e6a94f2f2ee1988237f8\",\"payee\":\"root:radik:pizzeria\",\"version\":\"green.bank.merchant_tariff.v03\",\"world\":\"portable:7920706dbb884b4db8b8ec094fcfcdc9\"}}"
  }
};

;
// Green 21.2 export reader. Fixed case, no network, no application calls.
// Load records.js before this file. See README.md for the assumptions and inputs.
(() => {
  'use strict';
  const names = { O: 'order.json', S: 'bank-statement.json', T: 'kitchen-receipt.json', F: 'bank-settlement.json' };
  const orderID = 'gameorder:13702497cbd6afd759c485fd2c7f173f0fdd5b007804505bb3c5df8cee52b714';
  const world = 'portable:7920706dbb884b4db8b8ec094fcfcdc9';
  const bank = 'root:radik:game_bank', shop = 'root:radik:pizzeria', customer = 'root:radik:customer';
  const expect = (ok, label) => { if (!ok) throw new Error('Green 21.2: ' + label); };
  const unavailable = () => {
    throw Object.assign(new Error('Web Crypto with Ed25519 is required.'), { code: 'CRYPTO_UNAVAILABLE' });
  };
  const utf8 = value => new TextEncoder().encode(value);
  const hex = buf => Array.from(new Uint8Array(buf), x => x.toString(16).padStart(2, '0')).join('');
  function bytes(s, n) {
    expect(typeof s === 'string' && s.length === 2*n && /^[a-f0-9]+$/.test(s), 'hex encoding');
    return Uint8Array.from(s.match(/../g), x => parseInt(x, 16));
  }
  // Apply the published profile to these records, including its ASCII escaping rule.
  function canonical(value) {
    return JSON.stringify(value, (_, v) =>
      v && typeof v === 'object' && !Array.isArray(v)
        ? Object.fromEntries(Object.keys(v).sort().map(k => [k, v[k]])) : v
    ).replace(/[^\x00-\x7e]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
  }
  const sha = async b => hex(await globalThis.crypto.subtle.digest('SHA-256', b));
  const hash = obj => sha(utf8(canonical(obj)));
  function packedCommitment(commitment) {
    const tag = utf8('HEDGEHOG_KERNEL_V01\0'), domain = utf8('hedgehog.kernel.root_commitment.v01');
    const body = utf8(canonical(commitment));
    const buf = new Uint8Array(tag.length + 4 + domain.length + 8 + body.length);
    const numbers = new DataView(buf.buffer);
    buf.set(tag);
    numbers.setUint32(tag.length, domain.length, false);
    buf.set(domain, tag.length + 4);
    numbers.setBigUint64(tag.length + 4 + domain.length, BigInt(body.length), false);
    buf.set(body, buf.length - body.length);
    return buf;
  }
  async function authenticate(env, role, purpose, manifest, keys) {
    const { value, commitment: c, signature: s } = env, signer = keys[role];
    expect(signer.root === (role === 'bank' ? bank : shop), 'owner role');
    expect(c.owner_root_id === signer.root && c.key_id === signer.key_id, 'key assignment');
    expect(c.commitment_scope === 'gate5:' + purpose + ':v01' && c.commitment_version === 'v0.1', 'scope');
    expect(c.transaction_id === 'transaction:gate5:reference', 'profile');
    expect(c.artifact_hash === await hash(value) && c.manifest_hash === manifest, 'artifact or manifest');
    expect(c.commitment_id === 'g5commit:' + await hash({ purpose, value }), 'commitment ID');
    expect(s.signature_version === 'v0.1' && s.algorithm === 'Ed25519', 'signature profile');
    for (const k of ['commitment_id', 'key_id', 'transaction_id', 'owner_root_id'])
      expect(c[k] === s[k], 'signature ' + k);
    const digest = await sha(packedCommitment(c));
    expect(s.commitment_hash === digest, 'commitment digest');
    const subtle = globalThis.crypto.subtle;
    const key = await subtle.importKey('raw', bytes(signer.ed25519_public_hex, 32), 'Ed25519', false, ['verify']);
    expect(await subtle.verify('Ed25519', key, bytes(s.signature_hex, 64), bytes(digest, 32)), 'signature ' + purpose);
    return value;
  }
  function match(left, right, fields) {
    for (const k of fields) expect(left[k] !== undefined && left[k] === right[k], 'mismatch in ' + k);
  }
  // Load each document only if it is listed by a selected holder. Confirm every
  // selected inventory digest for it against the same raw UTF-8 string.
  async function inspect(set) {
    expect(typeof set === 'string' && /^[CPB]{1,3}$/.test(set) && new Set(set).size === set.length, 'select C, P, B or a union');
    const data = globalThis.MRRecords, docs = {}, keys = data.publicKeys;
    for (const [id, name] of Object.entries(names)) {
      for (const who of set) {
        const file = who === 'C' && id === 'T' ? 'kitchen-ticket.json' : name;
        const list = data.exports[who];
        if (!Object.hasOwn(list, file)) continue;
        const raw = data.documents[id];
        expect(typeof raw === 'string' && list[file] === await sha(utf8(raw)), who + ' file ' + file);
        docs[id] ??= JSON.parse(raw);
      }
    }
    const documents = Object.keys(docs);
    const { O, S, T, F } = docs;
    expect(S && (!!O === !!T), 'incomplete inventory');
    const paymentManifest = { profile: 'green.private_checkout.v01', purpose: 'MERCHANT_PAYMENT_DISPOSITION',
      issuer: bank, audience: shop };
    const s = await authenticate(S, 'bank', 'CHECKOUT_MERCHANT_STATEMENT', await hash(paymentManifest), keys);
    expect(s.state === 'POSTED' && s.amount_minor === 2175 && s.currency === 'GAME_EUR', 'payment');
    expect(s.order_id === orderID && s.run_id === world && s.source_revision === 2, 'field identity');
    expect(s.issuer === bank && s.audience === shop && s.payer === customer && s.payee === shop &&
      s.purpose === paymentManifest.purpose, 'payment parties');
    const statementHash = await hash(S);
    let signatures = 1, ticket = false, split = false;
    if (O && T) {
      const { order_id, ...body } = O;
      expect(order_id === 'gameorder:' + await hash(body) && O.bank === bank, 'order ID or bank');
      const orderHash = await hash(O);
      const t = await authenticate(T, 'kitchen', 'CHECKOUT_KITCHEN_RECEIPT', orderHash, keys);
      const fields = ['order_id', 'payer', 'payee', 'amount_minor', 'currency', 'source_revision'];
      match(s, O, [...fields, 'run_id', 'offer_pointer_ref', 'offer_body_sha256']);
      match(t, O, [...fields, 'cart_sha256', 'draft_sha256']);
      expect(canonical(t.lines) === canonical(O.lines) && O.cart_sha256 === await hash(O.lines), 'basket');
      expect(t.order_sha256 === orderHash && s.order_sha256 === orderHash, 'order digest');
      expect(t.state === 'TICKET_ISSUED' && t.audience === customer && t.simulated === true, 'ticket');
      expect(t.bank_receipt_ref === s.receipt_id && typeof s.receipt_id === 'string' &&
        t.bank_receipt_sha256 === statementHash, 'ticket to statement');
      signatures++;
      ticket = true;
    }
    if (F) {
      const manifest = { version: 'green.bank.merchant_tariff.v03', purpose: 'MERCHANT_SETTLEMENT' };
      const f = await authenticate(F, 'bank', 'MERCHANT_TARIFF_SETTLEMENT', await hash(manifest), keys);
      match(f, s, ['order_id', 'order_sha256', 'payee', 'currency']);
      expect(f.paid_statement_sha256 === statementHash && f.world === s.run_id, 'settlement to statement');
      expect(f.gross === s.amount_minor && f.net === 2131 && f.fee === 44 && f.gross === f.net + f.fee, 'allocation');
      match(f.native, f, ['gross', 'net', 'fee', 'order_sha256']);
      signatures++;
      split = true;
    }
    return { documents, signatures, payment: true, ticket, split, all: ticket && split };
  }
  globalThis.MRVerify = async set => {
    if (!globalThis.crypto?.subtle || !globalThis.TextEncoder) unavailable();
    try { return await inspect(set); }
    catch (error) {
      if (error.name === 'NotSupportedError') unavailable();
      throw error;
    }
  };
})();

;(function interactions(){
const root=document.querySelector('.mr')
if(!root || !root.querySelector('#exports') || root.classList.contains('enhanced'))return
const q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)]
const sets=['S','OST','SF','OSTF'],inputs=qa('#exports input'),docs='OSTF'
let rev=0
const selected=()=>inputs.filter(i=>i.checked).map(i=>i.value).join('')
function showSet(){
rev++
let set=selected(),has=Array.from(docs).filter((v,i)=>Array.from(set).some(k=>['CP','CPB','CP','PB'][i].includes(k)))
qa('[data-file]').forEach(el=>{let ok=has.includes(el.dataset.file);el.classList.toggle('gone',!ok);el.querySelector('small').textContent=ok?('Included'):('Missing')})
qa('[data-test]').forEach((el,i)=>{let miss=[...sets[i]].filter(d=>!has.includes(d));el.textContent=miss.length?('Need ')+miss.join(' + '):('Ready');el.classList.toggle('yes',!miss.length)})
q('#localstate').textContent=''
q('#run').disabled=!set
q('#coverage').textContent=(set||'∅')+'   ·   '+has.length+'/4'
q('#lesson').textContent=!set?('No export selected. Missing evidence leaves these claims undecided.'):set==='C'?('The payment and the ticket can be joined. The fee remains outside this export.'):set==='B'?('The bank can show its split. The kitchen’s acceptance remains unconfirmed here.'):set==='P'?('The pizzeria holds all four selected records. It does not hold the bank’s full ledger here.'):('These exports together cover all four records, provided their holders may share them.')
}
inputs.forEach(i=>i.addEventListener('change',showSet))
q('#run').addEventListener('click',async()=>{
const stamp=++rev,k=selected(),b=q('#run'),a=q('#localstate');b.disabled=true;a.textContent=('Checking locally…')
try{let x=await globalThis.MRVerify(k);if(stamp!==rev)return
const checks=(['POSTED statement','ticket linked to order and statement','settlement linked to statement'])
a.textContent=('Verified')+' · '+x.signatures+' Ed25519 · '+checks.filter((_,i)=>[x.payment,x.ticket,x.split][i]).join(', ')+'.'
}catch(e){if(stamp===rev)a.textContent=e.code==='CRYPTO_UNAVAILABLE'||e instanceof TypeError||e.name==='NotSupportedError'||!globalThis.MRVerify?('Ed25519 unavailable here. Use the offline Node.js instructions below.'):('Verification failed. No conclusion. Check the public files.')}
finally{if(selected())b.disabled=false}
})
function draw(){
let swaps=qa('#switches input').map(x=>x.checked),a=0,nodes=[0,...swaps.map(x=>(a=a^Number(x)))],s=q('#cycle-pic')
for(let i=0;i<3;i++){for(let j=0;j<2;j++){
let e=s.querySelector(`#ln${i}${j}`),y=j?101:41,v=x=>x?101:41,x=29+90*i,y2=v(j^Number(swaps[i]))
e.setAttribute('d',`M${x+14},${y} L${x+76},${y2}`)
e.setAttribute('stroke',nodes[i]===j?'#56429f':'#a7a6b7');e.setAttribute('stroke-width',nodes[i]===j?3:1.4);e.setAttribute('stroke-dasharray',nodes[i]===j?'none':'4 3')
}}
for(let i=0;i<4;i++)for(let j=0;j<2;j++){s.querySelector(`#dot${i}${j}`).setAttribute('fill',nodes[i]===j?'#56429f':'white');s.querySelector(`#letter${i}${j}`).setAttribute('fill',nodes[i]===j?'white':'#575466')}
q('#path').textContent=nodes.map((b,i)=>'CPBC'[i]+'·'+'AB'[b]).join(' → ')+(a?('   /   mismatch'):('   /   closed'))
}
qa('#switches input').forEach(i=>i.addEventListener('change',draw))
showSet();draw();root.classList.add('enhanced')
function jump(){let s=document.getElementById(location.hash.slice(1));if(!s)return;for(let d=s;d;d=d.parentElement)if(d.tagName==='DETAILS')d.open=true}
window.addEventListener('hashchange',jump);jump()
})();