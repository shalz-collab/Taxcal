import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/professional-button";
import { Download, ArrowLeft, TrendingUp, TrendingDown, Calculator } from "lucide-react";
import { Link } from "react-router-dom";
import buildingBg from "@/assets/building-bg.jpg";

interface TaxCalculation {
  grossIncome: number;
  totalDeductions: number;
  taxableIncome: number;
  taxLiability: number;
  netIncome: number;
  savings: number;
  effectiveRate: number;
}

const TaxResults = () => {
  const [calculation, setCalculation] = useState<TaxCalculation | null>(null);
  const [formData, setFormData] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem('taxData');
    if (data) {
      const parsedData = JSON.parse(data);
      setFormData(parsedData);
      calculateTax(parsedData);
    }
  }, []);

  const calculateTax = (data: any) => {
    const income = Number(data.income) || 0;
    const section80c = Math.min(Number(data.section80c) || 0, 150000);
    const section80d = Number(data.section80d) || 0;
    const homeLoan = Number(data.homeLoanInterest) || 0;
    
    // Basic exemptions
    let basicExemption = 250000; // Standard for below 60
    if (data.age === '60to80') basicExemption = 300000;
    if (data.age === 'above80') basicExemption = 500000;
    
    const totalDeductions = section80c + section80d + homeLoan;
    const taxableIncome = Math.max(0, income - basicExemption - totalDeductions);
    
    // Tax calculation based on new regime (simplified)
    let tax = 0;
    if (taxableIncome > 1500000) {
      tax = 37500 + (taxableIncome - 1500000) * 0.30;
    } else if (taxableIncome > 1250000) {
      tax = 12500 + (taxableIncome - 1250000) * 0.25;
    } else if (taxableIncome > 1000000) {
      tax = 12500 + (taxableIncome - 1000000) * 0.20;
    } else if (taxableIncome > 750000) {
      tax = 0 + (taxableIncome - 750000) * 0.15;
    } else if (taxableIncome > 500000) {
      tax = 0 + (taxableIncome - 500000) * 0.10;
    } else if (taxableIncome > 300000) {
      tax = 0 + (taxableIncome - 300000) * 0.05;
    }
    
    // Add cess
    const cess = tax * 0.04;
    const totalTax = tax + cess;
    
    const netIncome = income - totalTax;
    const savings = totalDeductions;
    const effectiveRate = income > 0 ? (totalTax / income) * 100 : 0;

    setCalculation({
      grossIncome: income,
      totalDeductions,
      taxableIncome,
      taxLiability: totalTax,
      netIncome,
      savings,
      effectiveRate
    });
  };

  if (!calculation || !formData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="text-center p-8">
            <Calculator className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">Loading your tax calculation...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen bg-background py-8 relative"
      style={{
        backgroundImage: `url(${buildingBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-background/70 backdrop-blur-sm"></div>
      
      <div className="relative z-10">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Your Tax Summary</h1>
            <p className="text-muted-foreground">Based on your income and deductions</p>
          </div>

        {/* Main Tax Liability Card */}
        <Card className="mb-8 border-0 bg-gradient-to-br from-primary/5 to-secondary/5 shadow-[var(--shadow-card)] bg-card/95 backdrop-blur-sm">
          <CardContent className="text-center p-8">
            <div className="mb-4">
              <h2 className="text-lg text-muted-foreground mb-2">Your Tax Liability</h2>
              <div className="text-4xl font-bold text-primary mb-2">
                ₹{calculation.taxLiability.toLocaleString()}
              </div>
              <p className="text-sm text-muted-foreground">
                Effective Tax Rate: {calculation.effectiveRate.toFixed(2)}%
              </p>
            </div>
            
            {calculation.savings > 0 && (
              <div className="inline-flex items-center px-4 py-2 bg-secondary/10 rounded-full text-secondary text-sm font-medium">
                <TrendingDown className="h-4 w-4 mr-2" />
                You saved ₹{calculation.savings.toLocaleString()} through deductions
              </div>
            )}
          </CardContent>
        </Card>

        {/* Breakdown Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="shadow-[var(--shadow-card)] bg-card/95 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-foreground">Gross Income</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                ₹{calculation.grossIncome.toLocaleString()}
              </div>
              <p className="text-sm text-muted-foreground mt-1">Annual income</p>
            </CardContent>
          </Card>

          <Card className="shadow-[var(--shadow-card)] bg-card/95 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-foreground">Total Deductions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-secondary">
                ₹{calculation.totalDeductions.toLocaleString()}
              </div>
              <p className="text-sm text-muted-foreground mt-1">Exemptions & investments</p>
            </CardContent>
          </Card>

          <Card className="shadow-[var(--shadow-card)] bg-card/95 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-foreground">Taxable Income</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">
                ₹{calculation.taxableIncome.toLocaleString()}
              </div>
              <p className="text-sm text-muted-foreground mt-1">After deductions</p>
            </CardContent>
          </Card>
        </div>

        {/* Net Income Card */}
        <Card className="mb-8 shadow-[var(--shadow-card)] bg-card/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-secondary" />
              Take Home Income
            </CardTitle>
            <CardDescription>Your income after tax deduction</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-secondary">
              ₹{calculation.netIncome.toLocaleString()}
            </div>
            <p className="text-muted-foreground mt-2">
              Monthly: ₹{Math.round(calculation.netIncome / 12).toLocaleString()}
            </p>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="hero" size="lg" className="flex items-center">
            <Download className="h-4 w-4 mr-2" />
            Download PDF Report
          </Button>
          
          <Button variant="outline" size="lg" asChild>
            <Link to="/calculator" className="flex items-center">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Recalculate
            </Link>
          </Button>
        </div>

        {/* Disclaimer */}
        <Card className="mt-8 border border-accent/20 bg-accent/5 backdrop-blur-sm">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground text-center">
              <strong>Disclaimer:</strong> This calculation is based on general tax rules and is for informational purposes only. 
              Please consult a tax professional for accurate tax planning and filing.
            </p>
          </CardContent>
        </Card>
        </div>
      </div>
    </div>
  );
};

export default TaxResults;