import { notFound } from 'next/navigation'

// Toute URL inconnue du site public affiche la page 404 traduite (app/[locale]/not-found.tsx)
export default function CatchAllPage() {
  notFound()
}
