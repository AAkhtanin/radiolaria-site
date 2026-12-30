import { cards } from '../lib/m3-decisions.mjs';

const byId = id => document.getElementById(id);
const section = document.querySelector('[data-m3]');
const card = cards[section.dataset.m3];

if (card) {
  const panel = section.querySelector('.m3-controls');
  const values = Object.fromEntries(card.controls.map(f => [f.name, f.initial]));
  panel.hidden = false;
  panel.addEventListener('click', event => {
    const button = event.target.closest('button[data-option]');
    if (!button) return;
    const field = button.closest('fieldset');
    values[field.dataset.field] = button.dataset.option;
    for (const b of field.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b === button));
    const output = card.compute(values);
    for (const key of ['state','result','why','detail']) byId(key).textContent = output[key] || 'Result';
  });
}

const gallery = byId('m3-frames');
function selectFrame(i) {
  for (const frame of section.querySelectorAll('[data-screen]')) frame.hidden = Number(frame.dataset.screen) !== i;
  for (const b of gallery.querySelectorAll('button')) b.setAttribute('aria-pressed', String(Number(b.dataset.frame) === i));
}
if (gallery) {
  section.querySelector('.m3-gallery').setAttribute('aria-live','polite');
  selectFrame(0);
  gallery.hidden = false;
  gallery.addEventListener('click', e => {
    if (e.target.matches('button')) selectFrame(Number(e.target.dataset.frame));
  });
}
function followAnchor() {
  const dest = byId(location.hash.slice(1));
  if (dest?.matches('details.m3-claim')) {
    dest.open = true;
    dest.scrollIntoView({block:'start'});
  } else if (dest?.hasAttribute('data-screen')) {
    selectFrame(Number(dest.dataset.screen));
    dest.scrollIntoView({block:'start'});
  }
}
followAnchor();
window.addEventListener('hashchange',followAnchor);

// Fixed teaching branches. Counts are [held, settled, paid sends, remote status reads].
const states = {
  start:['Owner decision','The coverage check was free. A paid processor inquiry needs permission.',[0,0,0,0],
    [['Decline','no'], ['Approve 2 training units','approve']]],
  no:['Declined','The owner declined. No paid processor inquiry was sent. The free receipt stays in this case.',[0,0,0,0],
    [['Check decision again','retry']]],
  retry:['Coverage receipt reused','The buyer still has one free answer. A second decline costs nothing.',[0,0,0,0],
    [['Decline','twice'],['Approve 2 training units','approve']]],
  twice:['Two declines · one free answer','The paid request was never sent. Reusing the receipt did not spend another free question.',[0,0,0,0],[]],
  approve:['Approved · choose a training case','Choose the simulated interruption before sending. The two cases are independent.',[0,0,0,0],
    [['Reply lost after record','lost'], ['Interrupted before record','absent']]],
  lost:['Reply lost after record','The processor will keep the original. Its reply will not reach the buyer.',[0,0,0,0],[['Send once','unknown']]],
  absent:['Interrupted before record','The original will not be available when the buyer checks.',[0,0,0,0],[['Send once','missing']]],
  unknown:['UNKNOWN','The buyer has no reply. Use the one permitted read of the original. Do not resend.',[2,0,1,0],[['Check original status','saved']]],
  missing:['UNKNOWN','The buyer has no reply. A single status read is allowed. Do not resend.',[2,0,1,0],[['Check original status','hold']]],
  hold:['UNKNOWN · no reads left','No original found. Keep the workspace for review. The two units stay on hold, with no automatic retry.',[2,0,1,1],[]],
  saved:['PENDING_USE','The original is saved. The hold became one charge. Using the receipt locally requires no further status read.',[0,2,1,1],[['Use saved receipt','confirmed']]],
  confirmed:['CONFIRMED · 443','Rye + Y. Saved case: Risk at 5. Next form: G4 at 51. This recommendation placed no order.',[0,2,1,1],[]]
};

if (byId('risk')) {
  const actions = byId('risk-actions');
  const render = (id, moveFocus) => {
    const [title, reason, counts, choices] = states[id];
    byId('risk-state').textContent = 'Risk · 5  /  Free receipts · 1';
    byId('risk-title').textContent = title;
    byId('risk-text').textContent = reason;
    byId('risk-counts').replaceChildren(...counts.map((n,i)=>{
      const box = document.createElement('div'), dt=document.createElement('dt'), dd=document.createElement('dd');
      dt.textContent = ['Held','Paid','Sends','Reads'][i];
      dd.textContent = String(n);
      box.append(dt,dd);
      return box;
    }));
    actions.replaceChildren();
    for (const [label,target] of [...choices,...(id==='start'?[]:[['New training case','start']])]) {
      const b=document.createElement('button');
      b.type='button';
      b.textContent=label;
      b.addEventListener('click',()=>render(target,true));
      actions.append(b);
    }
    if (moveFocus) byId('risk-title').focus({preventScroll:true});
  };
  render('start',false);
  section.querySelector('.m3-flow').hidden = false;
}
