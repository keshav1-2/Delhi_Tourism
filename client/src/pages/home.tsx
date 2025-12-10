import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground p-4">
      <div className="max-w-2xl text-center space-y-8">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl text-primary">
          Delhi Tourism Project
        </h1>
        <p className="text-xl text-muted-foreground">
          Your complete guide to the heritage and culture of Delhi.
          Explore 10 handcrafted pages featuring monuments, history, and more.
        </p>
        <div className="flex justify-center gap-4">
          <a href="/delhi-project/index.html">
            <Button size="lg" className="gap-2 text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all">
              Launch Website <ArrowRight className="h-5 w-5" />
            </Button>
          </a>
        </div>
        <p className="text-sm text-muted-foreground pt-8">
          This is a static HTML website hosted within this project.
        </p>
      </div>
    </div>
  );
}
