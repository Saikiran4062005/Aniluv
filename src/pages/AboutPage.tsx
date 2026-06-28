import { Heart, Users, Star, Sparkles, Mail, MapPin } from "lucide-react";
import { MainLayout } from "@/layouts/MainLayout";

const AboutPage = () => {
  const team = [
    {
      name: "Sakura Tanaka",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
      bio: "Anime enthusiast since childhood with a passion for building communities."
    },
    {
      name: "Kenji Yamamoto",
      role: "Lead Developer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
      bio: "Full-stack developer who codes while watching anime marathons."
    },
    {
      name: "Yuki Sato",
      role: "Content Curator",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
      bio: "Has watched over 1000 anime series and counting."
    },
    {
      name: "Ryu Nakamura",
      role: "Community Manager",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
      bio: "Connects anime fans worldwide and organizes community events."
    }
  ];

  return (
    <MainLayout>
      {/* Hero */}
      <section className="py-16 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary mb-6">
            <Sparkles className="w-5 h-5" />
            <span className="font-medium">About Us</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-6">
            Welcome to <span className="text-gradient">Aniluv</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We're a passionate community of anime enthusiasts dedicated to helping you discover, 
            explore, and celebrate the wonderful world of Japanese animation.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Our Mission",
                description: "To create the most comprehensive and user-friendly anime database, connecting fans worldwide with the content they love."
              },
              {
                icon: Users,
                title: "Our Community",
                description: "Over 100,000 anime enthusiasts sharing reviews, recommendations, and their passion for Japanese animation."
              },
              {
                icon: Star,
                title: "Our Standards",
                description: "We curate only the best anime with accurate information, genuine reviews, and up-to-date content."
              }
            ].map((item, index) => (
              <div
                key={item.title}
                className="glass rounded-xl p-8 text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A group of dedicated anime fans working to bring you the best experience.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div
                key={member.name}
                className="glass rounded-xl p-6 text-center animate-fade-in-up hover:neon-glow transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-primary/30"
                />
                <h3 className="font-display font-semibold text-foreground">
                  {member.name}
                </h3>
                <p className="text-sm text-primary mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto glass rounded-2xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-display font-bold text-foreground mb-4">
                Get in Touch
              </h2>
              <p className="text-muted-foreground">
                Have questions, suggestions, or just want to say hi? We'd love to hear from you!
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Email Us</h4>
                    <p className="text-muted-foreground">hello@aniluv.com</p>
                    <p className="text-muted-foreground">support@aniluv.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Location</h4>
                    <p className="text-muted-foreground">Tokyo, Japan</p>
                    <p className="text-muted-foreground">(We're a remote-first team!)</p>
                  </div>
                </div>
              </div>

              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="input-neon"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="input-neon"
                />
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className="input-neon resize-none"
                />
                <button type="submit" className="btn-neon w-full">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default AboutPage;
