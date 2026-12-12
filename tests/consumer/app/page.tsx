import { Button, Card, DateCard, LoadingScreen, SearchField, StatusTag } from "genova-church-ui";

export default function Home() {
  return (
    <>
      <h1 className="font-heading text-2xl">Membros</h1>
      <SearchField label="Buscar membro" />
      <Card>
        <StatusTag tone="success">Ativo</StatusTag>
      </Card>
      {Array.from({ length: 8 }, (_, index) => (
        <DateCard key={index} date="2026-12-15">
          Aniversário {index + 1}
        </DateCard>
      ))}
      <LoadingScreen />
      <Button>Último botão</Button>
    </>
  );
}
