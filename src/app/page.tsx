export default function SplashPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white relative overflow-hidden">
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-primary/10" />
      <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-accent/10" />
      <div className="text-center">
        <h1 className="font-headline text-7xl font-bold text-foreground">
          Taama Gafe
        </h1>
        <p className="mt-4 text-xl text-muted-foreground">
          Your Travel Companion
        </p>
      </div>
    </main>
  );
}
