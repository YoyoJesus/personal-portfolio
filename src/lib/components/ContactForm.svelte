<script lang="ts">
  import emailjs from "@emailjs/browser";
  import { PUBLIC_EMAILJS_PUBLIC_KEY, PUBLIC_EMAILJS_SERVICE_ID, PUBLIC_EMAILJS_TEMPLATE_ID } from "$app/env/public";

  let { open = $bindable(false) } = $props();

  let dialog: HTMLDialogElement;
  let form: HTMLFormElement;
  let sending = $state(false);
  let failed = $state(false);
  let sent = $state(false);
  let toastTimeout: ReturnType<typeof setTimeout>;

  $effect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) dialog.showModal();
    else dialog.close();
  });

  async function onsubmit(e: SubmitEvent) {
    e.preventDefault();
    sending = true;
    failed = false;
    try {
      await emailjs.sendForm(PUBLIC_EMAILJS_SERVICE_ID, PUBLIC_EMAILJS_TEMPLATE_ID, form, PUBLIC_EMAILJS_PUBLIC_KEY);
      form.reset();
      open = false;
      sent = true;
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => (sent = false), 5000);
    } catch (error) {
      console.error("EmailJS Error:", error);
      failed = true;
    } finally {
      sending = false;
    }
  }
</script>

<!-- The keyboard equivalent of the backdrop click is Escape, which <dialog> handles. -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
  id="contact-modal"
  aria-labelledby="contact-title"
  class="fixed inset-0 h-full max-h-none w-full max-w-none items-center justify-center bg-black/70 backdrop-blur-sm open:flex"
  bind:this={dialog}
  onclose={() => (open = false)}
  onclick={(e) => e.target === e.currentTarget && (open = false)}
>
  <div class="relative w-full max-w-md rounded-2xl border border-neutral/20 bg-surface p-8 shadow-2xl">
    <button
      id="close-modal"
      class="absolute top-4 right-4 text-2xl text-neutral transition-colors hover:text-white"
      aria-label="Close modal"
      onclick={() => (open = false)}
    >
      ×
    </button>

    <h2 id="contact-title" class="mb-6 font-serif text-3xl font-bold text-white">Get in Touch</h2>

    <form id="contact-form" class="space-y-4" bind:this={form} {onsubmit}>
      <div class="form-group">
        <label for="name" class="mb-2 block text-sm font-medium text-neutral">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          required
          class="w-full rounded-lg border border-neutral/30 bg-black/50 px-4 py-3 text-white placeholder-neutral/50 transition-all focus:border-primary focus:ring-2 focus:ring-primary/50 focus:outline-none"
          placeholder="Your name"
        />
      </div>

      <div class="form-group">
        <label for="email" class="mb-2 block text-sm font-medium text-neutral">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          required
          class="w-full rounded-lg border border-neutral/30 bg-black/50 px-4 py-3 text-white placeholder-neutral/50 transition-all focus:border-primary focus:ring-2 focus:ring-primary/50 focus:outline-none"
          placeholder="your.email@example.com"
        />
      </div>

      <div class="form-group">
        <label for="message" class="mb-2 block text-sm font-medium text-neutral">Message:</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          required
          class="w-full resize-none rounded-lg border border-neutral/30 bg-black/50 px-4 py-3 text-white placeholder-neutral/50 transition-all focus:border-primary focus:ring-2 focus:ring-primary/50 focus:outline-none"
          placeholder="Your message..."
        ></textarea>
      </div>

      <button
        type="submit"
        id="submit-btn"
        disabled={sending}
        class="w-full rounded-full bg-primary px-8 py-4 font-medium text-black transition-all hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {sending ? "Sending..." : "Send Message"}
      </button>
      {#if failed}
        <p role="alert" class="text-sm font-medium text-red-400">Failed to send message. Please try again.</p>
      {/if}
    </form>
  </div>
</dialog>

<!-- Toast Notification -->
<div
  id="toast"
  role="status"
  class={[
    "fixed top-4 right-4 z-[60] min-w-[300px] rounded-lg border border-green-500/20 bg-green-500/10 px-6 py-4 shadow-lg backdrop-blur-sm",
    !sent && "sr-only",
  ]}
>
  {#if sent}
    <p class="text-sm font-medium text-green-400">Message sent successfully! I'll get back to you soon.</p>
  {/if}
</div>
