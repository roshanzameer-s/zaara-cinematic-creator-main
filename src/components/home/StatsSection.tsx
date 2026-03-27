const stats = [
  { number: "100K+", label: "Instagram Followers" },
  { number: "15+", label: "Short Films" },
  { number: "8+", label: "Awards Won" },
  { number: "50+", label: "Brand Collaborations" },
];

const StatsSection = () => {
  return (
    <section className="py-20 bg-card border-y border-border">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl md:text-5xl font-display font-bold text-gradient-gold mb-2">
                {stat.number}
              </div>
              <div className="text-sm font-body uppercase tracking-widest text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
