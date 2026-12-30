import { Page } from "@/components/motion/Page";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactDetails } from "@/components/layout/ContactDetails";

export default function Contato() {
  return (
    <Page title="Contato" description="Fale com o Barbosa & Mortari Advogados: e-mail, WhatsApp e endereço na Rua Pernambuco, 390, sala 407, Centro, Londrina/PR.">
      <PageHeader title="Contato" description="Conte o que aconteceu e, se tiver, envie os documentos principais. A conversa é sigilosa e não cria obrigação de contratar." />
      <section className="bg-navy-950 text-navy-200">
        <div className="container py-16 md:py-24">
          <ContactDetails />
        </div>
      </section>
    </Page>
  );
}
