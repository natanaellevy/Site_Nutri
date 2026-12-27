// Momento interativo: a pessoa escolhe o assunto da primeira conversa
// e o link do WhatsApp já abre com a mensagem correspondente.
// Usa somente títulos de serviços já existentes em src/config/site.ts.

import { buildWhatsAppUrl } from "../lib/whatsapp";

export const initTopicPicker = () => {
  const picker = document.querySelector<HTMLElement>("[data-topic-picker]");
  if (!picker) return;

  const options = Array.from(
    picker.querySelectorAll<HTMLButtonElement>("[data-topic-title]")
  );
  const cta = picker.querySelector<HTMLAnchorElement>("[data-topic-cta] a");
  if (options.length === 0 || !cta) return;

  const select = (title: string) => {
    options.forEach((option) => {
      const selected = option.dataset.topicTitle === title;
      option.classList.toggle("is-selected", selected);
      option.setAttribute("aria-pressed", String(selected));
    });

    cta.href = buildWhatsAppUrl(
      `Olá! Vim pelo site e quero conversar sobre ${title}.`,
      "seletor-servicos"
    );
  };

  options.forEach((option) => {
    option.addEventListener("click", () => {
      const title = option.dataset.topicTitle;
      if (title) select(title);
    });
  });
};
