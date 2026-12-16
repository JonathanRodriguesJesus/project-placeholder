import { createFileRoute } from "@tanstack/react-router";

// A Torre é um arquivo único (public/torre-outbound.html), gerado fora da Lovable.
// Para atualizar os dados, basta trocar esse arquivo; esta rota só o mostra em tela cheia.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Torre de Controle Outbound · Rede ANCORA" },
      { name: "description", content: "Torre de Controle Outbound da Rede ANCORA" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/torre-outbound.html"
      title="Torre de Controle Outbound"
      allow="fullscreen"
      className="fixed inset-0 h-full w-full border-0"
    />
  );
}
