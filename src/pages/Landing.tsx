import { Calculator, TrendingUp, FileText, Shield, LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/professional-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import buildingBg from "@/assets/building-bg.jpg";
const Landing = () => {
  const features = [{
    icon: Calculator,
    title: "Income Slab Entry",
    description: "Accurate tax calculations with automatic slab detection and standard deduction optimization."
  }, {
    icon: TrendingUp,
    title: "Auto-Tax Calculation",
    description: "Get instant tax calculations with insights on how to save more through strategic investments."
  }, {
    icon: FileText,
    title: "Payment Portal",
    description: "Integrated payment portal for tax payments with professional PDF reports and detailed breakdowns."
  }, {
    icon: Shield,
    title: "Secure & Private",
    description: "Your financial data is processed securely without storing any personal information."
  }];
  return <div className="min-h-screen bg-background relative" style={{
    backgroundImage: `url(${buildingBg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundAttachment: 'fixed'
  }}>
      {/* Background overlay */}
      <div className="absolute inset-0 bg-background/70 backdrop-blur-sm"></div>
      
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto text-center">
              <div className="animate-[fade-in_0.6s_ease-out] mb-6">
                
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 animate-[fade-in_0.8s_ease-out_0.2s_both]">
                TaxCal
                <span className="text-primary block mt-2">Income Tax Calculator</span>
              </h1>
              
              <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-[fade-in_1s_ease-out_0.4s_both]">
                Complete Income Tax Calculator with Form-Based Input and Auto Summary Generation. 
                Calculate your tax liability, optimize deductions, and manage payments effortlessly.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-[fade-in_1.2s_ease-out_0.6s_both]">
                <Button variant="hero" size="xl" asChild className="w-full sm:w-auto">
                  <Link to="/calculator">
                    Start Calculating Now
                    <Calculator className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                
                <Button variant="outline" size="xl" asChild className="w-full sm:w-auto">
                  <Link to="/login">
                    <LogIn className="mr-2 h-5 w-5" />
                    Login to Portal
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Why Choose TaxCal?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Professional-grade tax calculation tools with integrated payment portal designed for accuracy and ease of use.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 bg-card/90 backdrop-blur-sm shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)]">
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <CardDescription className="text-sm leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>)}
            </div>
          </div>
        </section>

        {/* About Project Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="border-0 bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-sm shadow-[var(--shadow-card)]">
                <CardContent className="p-12">
                  <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-6 text-center">
                    About This Project
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div>
                      <h4 className="text-xl font-semibold text-foreground mb-4">Model 1: Core Calculator</h4>
                      <p className="text-muted-foreground mb-4">
                        Developed by <strong>Aravindan VG</strong>, this model provides comprehensive income slab entry, 
                        standard deduction calculations, and automated tax computation based on current Indian tax regulations.
                      </p>
                      <ul className="text-sm text-muted-foreground space-y-2">
                        <li>• Multi-step form-based input system</li>
                        <li>• Real-time tax calculations</li>
                        <li>• Support for all tax exemptions</li>
                        <li>• Age-based tax slab optimization</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-xl font-semibold text-foreground mb-4">Model 2: Payment Portal</h4>
                      <p className="text-muted-foreground mb-4">
                        Enhanced by <strong>Parjapath Jogender</strong>, this integrated payment portal allows seamless 
                        tax payment processing with detailed summary generation and receipt management.
                      </p>
                      <ul className="text-sm text-muted-foreground space-y-2">
                        <li>• Secure payment gateway integration</li>
                        <li>• Auto-generated tax summaries</li>
                        <li>• Professional PDF reports</li>
                        <li>• Transaction history tracking</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-muted-foreground mb-6">
                      <strong>Login Required:</strong> Access to the tax calculator and payment portal requires user authentication 
                      to ensure data security and personalized tax calculations.
                    </p>
                    <Button variant="hero" size="xl" asChild className="shadow-[var(--shadow-button)]">
                      <Link to="/login">
                        Login to Access Portal
                        <LogIn className="ml-2 h-5 w-5" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </div>;
};
export default Landing;