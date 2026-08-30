import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-full space-y-4 p-8 text-center">
      <h2 className="text-2xl font-bold text-foreground">404 - Not Found</h2>
      <p className="text-muted-foreground">Could not find requested resource</p>
      <Link
        href="/"
        className="px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-md hover:bg-primary/20 transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}
