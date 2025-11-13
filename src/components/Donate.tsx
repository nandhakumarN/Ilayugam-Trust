import { Heart, CreditCard, Building2, Smartphone } from "lucide-react";

const Donate = () => {
  const donationMethods = [
    {
      icon: CreditCard,
      title: "Credit/Debit Card",
      description: "Secure online payment"
    },
    {
      icon: Building2,
      title: "Bank Transfer",
      description: "Direct bank deposit"
    },
    {
      icon: Smartphone,
      title: "UPI/Mobile",
      description: "Quick mobile payment"
    }
  ];

  const amounts = [500, 1000, 2500, 5000];

  return (
    <section id="donate" className="py-20 bg-background scroll-reveal">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="text-primary" size={40} fill="currentColor" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Support Our <span className="gradient-text">Mission</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Your contribution helps us create lasting change in rural communities
            </p>
          </div>

          <div className="bg-card p-8 md:p-12 rounded-2xl shadow-xl border border-border mb-12">
            <h3 className="text-2xl font-bold text-card-foreground mb-6 text-center">Choose an Amount</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {amounts.map((amount) => (
                <button
                  key={amount}
                  className="bg-muted hover:bg-primary hover:text-primary-foreground transition-all p-6 rounded-xl font-bold text-xl border-2 border-transparent hover:border-primary"
                >
                  ₹{amount.toLocaleString()}
                </button>
              ))}
            </div>
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2 text-card-foreground">
                Custom Amount (₹)
              </label>
              <input
                type="number"
                placeholder="Enter amount"
                className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
              />
            </div>
            <button className="w-full bg-primary text-primary-foreground py-4 rounded-full font-bold text-lg hover:bg-primary/90 transition-all hover:scale-105 flex items-center justify-center gap-2">
              <Heart size={20} />
              Donate Now
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {donationMethods.map((method, index) => (
              <div
                key={index}
                className="bg-muted p-6 rounded-xl text-center hover:bg-primary/5 transition-all border border-border"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <method.icon className="text-primary" size={24} />
                </div>
                <h4 className="font-bold text-foreground mb-2">{method.title}</h4>
                <p className="text-sm text-muted-foreground">{method.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-muted p-8 rounded-2xl">
            <h3 className="text-xl font-bold text-foreground mb-4 text-center">Tax Benefits</h3>
            <p className="text-muted-foreground text-center">
              All donations to Ilayugam Trust are eligible for 80G tax exemption. 
              You'll receive a tax receipt for your records.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Donate;
