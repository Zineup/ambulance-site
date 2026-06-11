import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-6xl font-extrabold text-dark mb-4">404</h1>
      <p className="text-gray-600 text-lg mb-8">
        Page introuvable / الصفحة غير موجودة / Page not found
      </p>
      <Link href="/" className="btn-urgent">
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
