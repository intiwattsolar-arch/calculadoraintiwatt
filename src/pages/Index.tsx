import { Header } from "@/components/calculator/Header";
import { CalculatorForm } from "@/components/calculator/CalculatorForm";
import { Footer } from "@/components/calculator/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Main content */}
      <main className="flex-1 pb-12">
        <Header />
        <CalculatorForm />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
