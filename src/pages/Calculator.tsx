import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/professional-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Calculator as CalculatorIcon, ArrowRight, ArrowLeft, PieChart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import buildingBg from "@/assets/building-bg.jpg";

interface TaxData {
  income: string;
  age: string;
  hra: boolean;
  lta: boolean;
  medical: boolean;
  section80c: string;
  section80d: string;
  homeLoanInterest: string;
}

const Calculator = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<TaxData>({
    income: "",
    age: "",
    hra: false,
    lta: false,
    medical: false,
    section80c: "",
    section80d: "",
    homeLoanInterest: "",
  });

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Calculate and navigate to results
      localStorage.setItem('taxData', JSON.stringify(formData));
      navigate('/results');
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const updateFormData = (field: keyof TaxData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="income" className="text-sm font-medium">Annual Income (₹)</Label>
              <Input
                id="income"
                type="number"
                placeholder="Enter your annual income"
                value={formData.income}
                onChange={(e) => updateFormData('income', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="age" className="text-sm font-medium">Age Category</Label>
              <Select value={formData.age} onValueChange={(value) => updateFormData('age', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select your age category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="below60">Below 60 years</SelectItem>
                  <SelectItem value="60to80">60-80 years (Senior Citizen)</SelectItem>
                  <SelectItem value="above80">Above 80 years (Super Senior Citizen)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Common Exemptions</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hra"
                  checked={formData.hra}
                  onCheckedChange={(checked) => updateFormData('hra', checked === true)}
                />
                <Label htmlFor="hra" className="text-sm">House Rent Allowance (HRA)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="lta"
                  checked={formData.lta}
                  onCheckedChange={(checked) => updateFormData('lta', checked === true)}
                />
                <Label htmlFor="lta" className="text-sm">Leave Travel Allowance (LTA)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="medical"
                  checked={formData.medical}
                  onCheckedChange={(checked) => updateFormData('medical', checked === true)}
                />
                <Label htmlFor="medical" className="text-sm">Medical Allowance</Label>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Investment Deductions</h3>
            <div>
              <Label htmlFor="section80c" className="text-sm font-medium">Section 80C Investments (₹)</Label>
              <Input
                id="section80c"
                type="number"
                placeholder="PPF, ELSS, Life Insurance, etc."
                value={formData.section80c}
                onChange={(e) => updateFormData('section80c', e.target.value)}
                className="mt-2"
              />
              <p className="text-xs text-muted-foreground mt-1">Maximum deduction: ₹1,50,000</p>
            </div>
            <div>
              <Label htmlFor="section80d" className="text-sm font-medium">Section 80D - Health Insurance (₹)</Label>
              <Input
                id="section80d"
                type="number"
                placeholder="Health insurance premium"
                value={formData.section80d}
                onChange={(e) => updateFormData('section80d', e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="homeLoan" className="text-sm font-medium">Home Loan Interest (₹)</Label>
              <Input
                id="homeLoan"
                type="number"
                placeholder="Interest paid on home loan"
                value={formData.homeLoanInterest}
                onChange={(e) => updateFormData('homeLoanInterest', e.target.value)}
                className="mt-2"
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Review Your Information</h3>
            <div className="space-y-4 p-4 bg-muted/20 rounded-lg">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Annual Income:</span>
                <span className="text-sm font-medium">₹{Number(formData.income).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Age Category:</span>
                <span className="text-sm font-medium">{formData.age}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">80C Investments:</span>
                <span className="text-sm font-medium">₹{Number(formData.section80c || 0).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Health Insurance:</span>
                <span className="text-sm font-medium">₹{Number(formData.section80d || 0).toLocaleString()}</span>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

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
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Tax Calculator</h1>
            <p className="text-muted-foreground">Calculate your income tax in simple steps</p>
        </div>

        <Card className="shadow-[var(--shadow-card)] bg-card/95 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between mb-4">
              <CardTitle className="text-xl">Step {step} of {totalSteps}</CardTitle>
              <div className="flex items-center space-x-2">
                <CalculatorIcon className="h-5 w-5 text-primary" />
                <span className="text-sm text-muted-foreground">{Math.round(progress)}% Complete</span>
              </div>
            </div>
            <Progress value={progress} className="h-2" />
          </CardHeader>

          <CardContent className="pb-8">
            {renderStep()}

            <div className="flex justify-between mt-8 pt-6 border-t">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={step === 1}
                className="flex items-center"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>

              <Button
                variant={step === totalSteps ? "success" : "default"}
                onClick={handleNext}
                disabled={
                  (step === 1 && (!formData.income || !formData.age)) ||
                  (step === 4 && !formData.income)
                }
                className="flex items-center"
              >
                {step === totalSteps ? (
                  <>
                    Calculate Tax
                    <PieChart className="h-4 w-4 ml-2" />
                  </>
                ) : (
                  <>
                    Next
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </div>
  );
};

export default Calculator;