import { SITE } from '../content';

const MESSAGES: Record<string, string> = {
  name: 'Tell me what to call you.',
  email: 'That email address does not look right.',
  message: 'A sentence or two about the project helps me reply usefully.',
};

/**
 * Contact form with inline validation and animated checkmark success state (ANIM-246, prefix `cfs-`).
 * Posts to SITE.contactEndpoint (Formspree / Web3Forms compatible).
 */
export function initContact() {
  const root = document.querySelector<HTMLElement>('.cfs');
  if (!root) return;

  const form = root.querySelector<HTMLFormElement>('.cfs-form')!;
  const done = root.querySelector<HTMLElement>('.cfs-done')!;
  const send = root.querySelector<HTMLButtonElement>('.cfs-send')!;
  const netErr = root.querySelector<HTMLElement>('.cfs-net-err');
  const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[name], textarea[name]')];

  const check = (field: (typeof fields)[number]) => {
    const ok = field.value.trim().length > 0 && field.checkValidity();
    field.setAttribute('aria-invalid', String(!ok));
    const errId = field.getAttribute('aria-describedby');
    if (errId) {
      const errEl = root.querySelector(`#${errId}`);
      if (errEl) errEl.textContent = ok ? '' : MESSAGES[field.name] ?? 'Please fill this field.';
    }
    return ok;
  };

  form.addEventListener('focusout', (e) => {
    const f = e.target as HTMLInputElement;
    if (fields.includes(f) && f.value) check(f);
  });

  form.addEventListener('input', (e) => {
    const f = e.target as HTMLInputElement;
    if (f.getAttribute('aria-invalid') === 'true') check(f);
    if (netErr) netErr.textContent = '';
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (netErr) netErr.textContent = '';
    const bad = fields.filter((f) => !check(f));
    if (bad.length) return bad[0].focus();

    send.setAttribute('aria-busy', 'true');
    send.querySelector('span')!.textContent = 'Sending';

    const endpoint = form.dataset.endpoint || SITE.contactEndpoint;
    const data = Object.fromEntries(new FormData(form).entries());

    // No form service configured yet: hand the brief to the visitor's mail app instead of failing.
    if (!endpoint) {
      const subject = `Project enquiry from ${String(data.name).trim()}`;
      const body = `${String(data.message).trim()}\n\n${String(data.name).trim()} <${String(data.email).trim()}>`;
      window.open(`mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_self');
      send.removeAttribute('aria-busy');
      send.querySelector('span')!.textContent = 'Send message';
      if (netErr) netErr.textContent = 'Your email app should open with the message filled in. Press send there.';
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      root.querySelector('.cfs-who')!.textContent = String(data.name ?? '').trim().split(/\s+/)[0] || 'there';
      form.hidden = true;
      done.hidden = false;
      done.querySelector<HTMLElement>('h3')?.focus();
    } catch {
      send.removeAttribute('aria-busy');
      send.querySelector('span')!.textContent = 'Send message';
      if (netErr) {
        netErr.textContent = 'Could not reach the form endpoint right now. Message me on WhatsApp or email instead.';
      }
    }
  });

  root.querySelector('.cfs-again')?.addEventListener('click', () => {
    form.reset();
    send.removeAttribute('aria-busy');
    send.querySelector('span')!.textContent = 'Send message';
    done.hidden = true;
    form.hidden = false;
    fields[0]?.focus();
  });

  // Click-to-copy email button: says "Copied" for 2 s
  const copyBtn = document.querySelector<HTMLButtonElement>('.copy-email-btn');
  if (copyBtn) {
    const labelEl = copyBtn.querySelector<HTMLElement>('.copy-email-label') ?? copyBtn;
    const original = labelEl.textContent || SITE.email;
    let timer = 0;
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || SITE.email;
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.append(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      labelEl.textContent = 'Copied';
      copyBtn.dataset.copied = 'true';
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        labelEl.textContent = original;
        delete copyBtn.dataset.copied;
      }, 2000);
    });
  }
}
