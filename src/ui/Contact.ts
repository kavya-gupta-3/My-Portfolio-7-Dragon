import { CONTACT } from '../data/content';
import { $, toast } from './dom';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface ContactHooks {
  onSent: () => void;
  onSound: (kind: 'send' | 'error') => void;
}

/**
 * Copy-to-clipboard email + the contact form. The form sends through
 * Web3Forms (without JavaScript it posts there by itself). Every outcome says
 * plainly what happened. If a message can't be delivered, it stays in the
 * form and a one-click link opens the visitor's mail app with it filled in,
 * so it is never lost.
 */
export function initContact(hooks: ContactHooks) {  const email = $<HTMLAnchorElement>('[data-email]');
  email?.addEventListener('click', () => {
    navigator.clipboard?.writeText(CONTACT.email).then(
      () => toast('Email copied — opening your mail app'),
      () => undefined,
    );
  });

  const form = $<HTMLFormElement>('#contact-form');
  const note = $('#cf-note');
  const status = $('#cf-status');
  if (!form) return;
  const set = (msg: string, error = false, state = 'Ready', link?: { href: string; text: string }) => {
    if (note) {
      note.textContent = msg;
      if (link) {
        const a = document.createElement('a');
        a.href = link.href;
        a.textContent = link.text;
        note.append(' ', a);
      }
      note.classList.toggle('is-error', error);
    }
    if (status) status.textContent = state;
  };
  const fields = ['name', 'email', 'message'].map((n) => form.elements.namedItem(n) as HTMLInputElement | HTMLTextAreaElement | null);
  /** Points at the field that needs fixing: marked for screen readers and focused. */
  const flag = (name: string | null) => {
    for (const f of fields) f?.setAttribute('aria-invalid', String(!!name && f.name === name));
    if (name) (form.elements.namedItem(name) as HTMLElement | null)?.focus();
  };
  for (const f of fields) f?.addEventListener('input', () => f.removeAttribute('aria-invalid'));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const payload = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
    };
    const invalid = (field: string, msg: string) => {
      flag(field);
      set(msg, true, 'Check this');
    };
    if (payload.name.length < 2) return invalid('name', 'Please add your name (at least 2 letters).');
    if (!EMAIL_RE.test(payload.email)) return invalid('email', 'Please check your email address, e.g. name@example.com.');
    if (payload.message.length < 10) return invalid('message', 'Please write a little more: at least one sentence (10+ characters).');
    flag(null);
    // the hidden spam trap was ticked: only a bot does that, so it is quietly dropped
    if (data.get('botcheck')) {
      form.reset();
      set('Thank you, your message was sent.', false, 'Sent');
      return;
    }
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (button) button.disabled = true;
    set('Sending your message…', false, 'Sending');
    try {
      const { endpoint, accessKey, subject, fromName } = CONTACT.form;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ access_key: accessKey, subject, from_name: fromName, botcheck: false, ...payload }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (res.ok && json.success) {
        form.reset();
        set(`Thank you, your message was sent. I’ll reply to ${payload.email}.`, false, 'Sent');
        hooks.onSound('send');
        hooks.onSent();
        return;
      }
      if (res.status === 429) {
        set('Too many messages in a short time. Please try again in a few minutes.', true, 'Please wait');
        hooks.onSound('error');
        return;
      }
      throw new Error(json.message ?? `HTTP ${res.status}`);
    } catch {
      // delivery failed or offline: keep the message, offer the mail app
      const subject = encodeURIComponent(`Hello from ${payload.name}`);
      const body = encodeURIComponent(`${payload.message}\n\n— ${payload.name} (${payload.email})`);
      set('Sorry, the message couldn’t be sent from the site. It’s still in the form.', true, 'Not sent', {
        href: `mailto:${CONTACT.email}?subject=${subject}&body=${body}`,
        text: `Send it by email instead (${CONTACT.email})`,
      });
      hooks.onSound('error');
    } finally {
      if (button) button.disabled = false;
    }
  });
}
