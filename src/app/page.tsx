import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import ThreeScene from '@/components/ThreeScene';
import IconScene from '@/components/IconScene';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import {
  Briefcase,
  Search,
  Users,
  Award,
  Star,
  Handshake,
  Calendar,
  HelpCircle,
  Mail,
  Lightbulb,
  Target,
  BarChart,
  FileText,
  MessageSquare,
  Building,
  ArrowRight,
  ShieldCheck,
  Heart,
  Trophy,
  ExternalLink,
} from 'lucide-react';
import { CareersForm } from '@/components/CareersForm';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <section id="home" className="relative overflow-hidden py-20 md:py-32">
          <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom dark:border-b dark:border-slate-100/5 [mask-image:linear-gradient(to_bottom,transparent,white)]"></div>
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center z-10">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tighter">
                Pairing Vision with<br />
                <span className="text-primary">Creative Brilliance</span>.
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Paired is a leading headhunting agency that specializes in sourcing and recruiting top creative and design talent from overseas. We connect innovative companies with the visionaries who bring ideas to life.
              </p>
              <div className="flex gap-4">
                <Button size="lg" asChild>
                  <a href="#services">
                    Our Services <ArrowRight className="ml-2" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="#contact">Contact Us</a>
                </Button>
              </div>
            </div>
            <div className="relative h-96 w-full">
              <ThreeScene />
            </div>
          </div>
        </section>

        <section id="about" className="py-20">
          <div className="container mx-auto px-4 text-center">
            <Badge variant="outline" className="mb-4">About Us</Badge>
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Why Paired?</h2>
            <p className="max-w-3xl mx-auto text-muted-foreground mb-12">
              At Paired, we understand that hiring the right talent is critical to the success of any organization. That's why we take a personalized, consultative approach to recruitment, working closely with our clients to understand their unique needs and requirements, and tailoring our search and selection process accordingly.
            </p>
            <div className="grid md:grid-cols-3 gap-8 text-left mb-16">
              <Card className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <CardHeader className="items-center">
                  <div className="h-20 w-20"><IconScene shape="lightbulb" /></div>
                  <CardTitle className="flex items-center gap-3 pt-4">Our Mission</CardTitle>
                </CardHeader>
                <CardContent>
                  To bridge the gap between exceptional creative professionals and the businesses that need their unique skills to innovate and grow.
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <CardHeader className="items-center">
                    <div className="h-20 w-20"><IconScene shape="target" /></div>
                  <CardTitle className="flex items-center gap-3 pt-4">Our Vision</CardTitle>
                </CardHeader>
                <CardContent>
                  To be the world's most trusted partner for creative talent acquisition, renowned for our deep industry knowledge and commitment to quality.
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <CardHeader className="items-center">
                    <div className="h-20 w-20"><IconScene shape="barchart" /></div>
                  <CardTitle className="flex items-center gap-3 pt-4">Our Approach</CardTitle>
                </CardHeader>
                <CardContent>
                  We combine data-driven insights with human intuition to identify candidates who not only have the right skills but also fit the company culture.
                </CardContent>
              </Card>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold font-headline mb-4">Our Values</h3>
            <p className="max-w-3xl mx-auto text-muted-foreground mb-12">
              Our values are the bedrock of our company. They guide our decisions, our interactions, and our commitment to both clients and candidates.
            </p>
            <div className="grid md:grid-cols-3 gap-8 text-left">
              <Card className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <CardHeader className="items-center">
                  <div className="h-20 w-20"><IconScene shape="integrity" /></div>
                  <CardTitle className="flex items-center gap-3 pt-4">Integrity</CardTitle>
                </CardHeader>
                <CardContent>
                  We operate with transparency and honesty in all our dealings. Trust is the foundation of our relationships.
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <CardHeader className="items-center">
                    <div className="h-20 w-20"><IconScene shape="empathy" /></div>
                  <CardTitle className="flex items-center gap-3 pt-4">Empathy</CardTitle>
                </CardHeader>
                <CardContent>
                  We listen and seek to understand the unique needs of every client and candidate, fostering a supportive and respectful partnership.
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <CardHeader className="items-center">
                    <div className="h-20 w-20"><IconScene shape="excellence" /></div>
                  <CardTitle className="flex items-center gap-3 pt-4">Excellence</CardTitle>
                </CardHeader>
                <CardContent>
                  We are relentless in our pursuit of outstanding results, constantly refining our process to deliver the highest quality of service.
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="services" className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <Badge variant="outline" className="mb-4">What We Do</Badge>
              <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Our Services</h2>
              <p className="max-w-3xl mx-auto text-muted-foreground mb-12">
                We offer a comprehensive suite of recruitment services designed to meet the diverse needs of the creative industry. Whether you're seeking visionary leadership or building a flexible team, our tailored approach ensures you find the perfect match.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="text-center p-4 border-2 border-transparent hover:border-primary transition-colors duration-300">
                <CardHeader className="items-center">
                  <div className="h-20 w-20 mb-4"><IconScene shape="search" /></div>
                  <CardTitle>Executive Search</CardTitle>
                </CardHeader>
                <CardContent className="text-left space-y-2">
                  <p>For leadership roles that shape your company's future, we conduct a targeted and discreet search to find exceptional talent. Our process includes:</p>
                  <ul className="list-disc list-inside text-sm text-muted-foreground">
                    <li>In-depth market analysis</li>
                    <li>Confidential candidate outreach</li>
                    <li>Rigorous vetting and interviews</li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="text-center p-4 border-2 border-transparent hover:border-primary transition-colors duration-300">
                <CardHeader className="items-center">
                  <div className="h-20 w-20 mb-4"><IconScene shape="briefcase" /></div>
                  <CardTitle>Contingent Recruitment</CardTitle>
                </CardHeader>
                <CardContent className="text-left space-y-2">
                  <p>Ideal for mid-to-senior roles, our contingent model provides flexibility and efficiency. We leverage our extensive network to connect you with top-tier candidates.</p>
                  <ul className="list-disc list-inside text-sm text-muted-foreground">
                    <li>Access to a curated talent pool</li>
                    <li>Success-based fee structure</li>
                    <li>Quick turnaround times</li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="text-center p-4 border-2 border-transparent hover:border-primary transition-colors duration-300">
                <CardHeader className="items-center">
                    <div className="h-20 w-20 mb-4"><IconScene shape="file" /></div>
                  <CardTitle>Retained Search</CardTitle>
                </CardHeader>
                <CardContent className="text-left space-y-2">
                  <p>For critical, hard-to-fill positions, a retained search guarantees a dedicated team and a comprehensive, exclusive process to secure the best candidate.</p>
                  <ul className="list-disc list-inside text-sm text-muted-foreground">
                    <li>Dedicated recruitment team</li>
                    <li>Priority access to candidates</li>
                    <li>Strategic partnership and reporting</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="collections" className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center">
                <Badge variant="outline" className="mb-4">Case Studies</Badge>
                <h2 className="text-3xl md:text-4xl font-bold font-headline mb-12">Success Stories</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="flex flex-col overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <Image src="https://placehold.co/600x400.png" alt="Tech Startup Office" width={600} height={400} className="w-full h-48 object-cover" data-ai-hint="tech office" />
                <CardHeader>
                  <CardTitle>Lead Designer for a Tech Unicorn</CardTitle>
                  <CardDescription>San Francisco, USA</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                  <p className="text-sm text-muted-foreground">Placed a visionary Lead Product Designer from Sweden. Their unique minimalist aesthetic transformed the client's user experience.</p>
                  <div className="flex justify-around text-center">
                    <div>
                      <p className="text-2xl font-bold text-primary">30%</p>
                      <p className="text-xs text-muted-foreground">Increase in Engagement</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-primary">50%</p>
                      <p className="text-xs text-muted-foreground">Faster Prototyping</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="flex flex-col overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <Image src="https://placehold.co/600x400.png" alt="Luxury Fashion Shoot" width={600} height={400} className="w-full h-48 object-cover" data-ai-hint="fashion shoot" />
                <CardHeader>
                  <CardTitle>Creative Director for a Global Brand</CardTitle>
                  <CardDescription>Paris, France</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                  <p className="text-sm text-muted-foreground">Sourced a top-tier Creative Director from Japan. The new director's campaign went viral, boosting brand visibility.</p>
                   <div className="flex justify-around text-center">
                    <div>
                      <p className="text-2xl font-bold text-primary">4x</p>
                      <p className="text-xs text-muted-foreground">Social Media Reach</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-primary">200%</p>
                      <p className="text-xs text-muted-foreground">Q-on-Q Sales Growth</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="flex flex-col overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <Image src="https://placehold.co/600x400.png" alt="Fintech App on a Phone" width={600} height={400} className="w-full h-48 object-cover" data-ai-hint="fintech app" />
                <CardHeader>
                  <CardTitle>UX/UI Team for a FinTech Innovator</CardTitle>
                  <CardDescription>London, UK</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                  <p className="text-sm text-muted-foreground">Assembled an entire team of UX/UI specialists from across Europe. Their effort streamlined the app's interface.</p>
                   <div className="flex justify-around text-center">
                    <div>
                      <p className="text-2xl font-bold text-primary">-50%</p>
                      <p className="text-xs text-muted-foreground">Transaction Time</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-primary">5 Star</p>
                      <p className="text-xs text-muted-foreground">App Store Rating</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        
        <section id="pricing" className="py-20 bg-card">
          <div className="container mx-auto px-4 text-center">
            <Badge variant="outline" className="mb-4">Pricing Models</Badge>
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Transparent Pricing</h2>
            <p className="max-w-2xl mx-auto text-muted-foreground mb-12">
              We believe in clear and fair pricing structures tailored to your needs. Our models are designed to provide value and ensure a successful partnership.
            </p>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card className="border-primary/50 border-2 shadow-lg">
                <CardHeader>
                  <CardTitle>Contingency Model</CardTitle>
                  <CardDescription>Flexibility and performance-based.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-left">
                  <p>A percentage of the candidate's first-year salary, payable only upon successful hiring. Ideal for mid-level roles.</p>
                  <Button className="w-full" asChild><a href="#contact">Get a Quote</a></Button>
                </CardContent>
              </Card>
              <Card className="bg-background">
                <CardHeader>
                  <CardTitle>Retainer Model</CardTitle>
                  <CardDescription>Dedicated partnership for critical hires.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-left">
                  <p>An upfront fee secures our dedicated resources for an exclusive, in-depth search. Perfect for senior and executive roles.</p>
                  <Button className="w-full" variant="outline" asChild><a href="#contact">Consult Us</a></Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center">
                <Badge variant="outline" className="mb-4">Testimonials</Badge>
                <h2 className="text-3xl md:text-4xl font-bold font-headline mb-12">What Our Partners Say</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarImage src="https://placehold.co/100x100.png" alt="Sarah L." data-ai-hint="woman portrait" />
                      <AvatarFallback>SL</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex gap-0.5 mb-2">
                        <Star className="w-5 h-5 fill-primary text-primary" />
                        <Star className="w-5 h-5 fill-primary text-primary" />
                        <Star className="w-5 h-5 fill-primary text-primary" />
                        <Star className="w-5 h-5 fill-primary text-primary" />
                        <Star className="w-5 h-5 fill-primary text-primary" />
                      </div>
                      <p className="italic">"Paired didn't just find us a designer; they found us a creative partner. The process was seamless, and the candidate has been a game-changer for our team."</p>
                      <footer className="mt-4 font-bold">- Sarah L., Head of Product</footer>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarImage src="https://placehold.co/100x100.png" alt="David C." data-ai-hint="man portrait" />
                      <AvatarFallback>DC</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex gap-0.5 mb-2">
                        <Star className="w-5 h-5 fill-primary text-primary" />
                        <Star className="w-5 h-5 fill-primary text-primary" />
                        <Star className="w-5 h-5 fill-primary text-primary" />
                        <Star className="w-5 h-5 fill-primary text-primary" />
                        <Star className="w-5 h-5 fill-primary text-primary" />
                      </div>
                      <p className="italic">"As a candidate, I felt supported and understood. Paired matched me with an opportunity that perfectly aligned with my career goals and creative aspirations."</p>
                      <footer className="mt-4 font-bold">- David C., Art Director</footer>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarImage src="https://placehold.co/100x100.png" alt="Emily R." data-ai-hint="woman face" />
                      <AvatarFallback>ER</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex gap-0.5 mb-2">
                        <Star className="w-5 h-5 fill-primary text-primary" />
                        <Star className="w-5 h-5 fill-primary text-primary" />
                        <Star className="w-5 h-5 fill-primary text-primary" />
                        <Star className="w-5 h-5 fill-primary text-primary" />
                        <Star className="w-5 h-5 fill-primary text-primary" />
                      </div>
                      <p className="italic">"Their global reach is impressive. They found us a phenomenal motion graphics artist from another continent, bringing a fresh perspective we desperately needed."</p>
                      <footer className="mt-4 font-bold">- Emily R., CEO of a Startup</footer>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarImage src="https://placehold.co/100x100.png" alt="Michael B." data-ai-hint="man face professional" />
                      <AvatarFallback>MB</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex gap-0.5 mb-2">
                        <Star className="w-5 h-5 fill-primary text-primary" />
                        <Star className="w-5 h-5 fill-primary text-primary" />
                        <Star className="w-5 h-5 fill-primary text-primary" />
                        <Star className="w-5 h-5 fill-primary text-primary" />
                        <Star className="w-5 h-5 fill-primary text-primary" />
                      </div>
                      <p className="italic">"The quality of candidates presented was exceptional. It's clear Paired has a deep network and a keen eye for top-tier creative talent. We filled a critical role faster than we ever thought possible."</p>
                      <footer className="mt-4 font-bold">- Michael B., Tech Lead</footer>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="partners" className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <h2 className="text-base font-semibold text-center text-muted-foreground uppercase tracking-wider mb-8">Trusted by innovative companies worldwide</h2>
            <div className="flex justify-center items-center gap-8 md:gap-16 flex-wrap">
              <Building className="w-24 h-24 text-muted-foreground transition-colors hover:text-primary" />
              <Building className="w-24 h-24 text-muted-foreground transition-colors hover:text-primary" />
              <Building className="w-24 h-24 text-muted-foreground transition-colors hover:text-primary" />
              <Building className="w-24 h-24 text-muted-foreground transition-colors hover:text-primary" />
              <Building className="w-24 h-24 text-muted-foreground transition-colors hover:text-primary" />
            </div>
          </div>
        </section>
        
        <section id="events" className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center">
                <Badge variant="outline" className="mb-4">Community</Badge>
                <h2 className="text-3xl md:text-4xl font-bold font-headline mb-12">Building a Creative Network</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <h3 className="text-2xl font-bold mb-6">Upcoming Events</h3>
                <div className="space-y-6">
                  <Card>
                    <CardContent className="pt-6 flex items-center gap-6">
                      <div className="h-16 w-16 flex-shrink-0"><IconScene shape="calendar" /></div>
                      <div>
                        <CardTitle className="text-xl">Webinar: The Future of Creative Work</CardTitle>
                        <CardDescription>Join our panel of experts as we discuss remote work, AI in design, and the skills of tomorrow. | July 25, 2024</CardDescription>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6 flex items-center gap-6">
                      <div className="h-16 w-16 flex-shrink-0"><IconScene shape="calendar" /></div>
                      <div>
                        <CardTitle className="text-xl">Portfolio Review Day</CardTitle>
                        <CardDescription>Get one-on-one feedback from our senior recruiters. Limited spots available. | August 15, 2024</CardDescription>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-6">Featured Creatives</h3>
                <div className="space-y-6">
                  <Card className="flex items-center p-4 gap-4">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src="https://placehold.co/100x100.png" alt="Alex Ivanov" data-ai-hint="man portrait art director"/>
                      <AvatarFallback>AI</AvatarFallback>
                    </Avatar>
                    <div className="flex-grow">
                      <CardTitle className="text-xl">Alex Ivanov</CardTitle>
                      <CardDescription>Product Designer, Motion Graphics</CardDescription>
                      <a href="#" className="text-sm text-primary hover:underline flex items-center gap-1">
                        View Portfolio <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </Card>
                   <Card className="flex items-center p-4 gap-4">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src="https://placehold.co/100x100.png" alt="Priya Sharma" data-ai-hint="woman portrait illustrator" />
                      <AvatarFallback>PS</AvatarFallback>
                    </Avatar>
                    <div className="flex-grow">
                      <CardTitle className="text-xl">Priya Sharma</CardTitle>
                      <CardDescription>Illustrator, Brand Strategist</CardDescription>
                       <a href="#" className="text-sm text-primary hover:underline flex items-center gap-1">
                        View Portfolio <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center">
                <Badge variant="outline" className="mb-4">Got Questions?</Badge>
                <h2 className="text-3xl md:text-4xl font-bold font-headline mb-12">Frequently Asked Questions</h2>
            </div>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible>
                <AccordionItem value="item-1">
                  <AccordionTrigger>What types of creative roles do you specialize in?</AccordionTrigger>
                  <AccordionContent>We specialize in a wide range of creative and design roles, including but not limited to Product Design, UX/UI, Graphic Design, Art Direction, Creative Direction, and Copywriting, from mid-level to executive leadership.</AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>What is your process for vetting candidates?</AccordionTrigger>
                  <AccordionContent>Our process is thorough. It includes an in-depth portfolio review, multiple rounds of interviews, technical assessments (where applicable), and reference checks to ensure we present only the most qualified and suitable candidates.</AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>How long does the recruitment process typically take?</AccordionTrigger>
                  <AccordionContent>The timeline can vary depending on the role's seniority and specific requirements. On average, the process from initial briefing to candidate placement takes between 4 to 8 weeks.</AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                  <AccordionTrigger>Do you source talent globally?</AccordionTrigger>
                  <AccordionContent>Yes, we have a global network and specialize in sourcing top creative and design talent from overseas. We handle the complexities of international recruitment to connect you with the best candidates, regardless of location.</AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>

        <section id="careers" className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <Badge variant="outline" className="mb-4">Careers</Badge>
              <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Contact Us About Your Career</h2>
              <p className="max-w-3xl mx-auto text-muted-foreground mb-12">
                We're always looking for exceptional talent to join our network. If you're a creative professional looking for your next opportunity, please get in touch.
              </p>
            </div>
            <CareersForm />
          </div>
        </section>
        
        <section id="contact" className="py-20 bg-card">
          <div className="container mx-auto px-4 text-center">
            <Badge variant="outline" className="mb-4">Contact</Badge>
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Get in Touch</h2>
            <p className="max-w-2xl mx-auto text-muted-foreground mb-12">
              Ready to find your next creative star or your dream job? Let's talk.
            </p>
            <Card className="max-w-lg mx-auto text-left">
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-center gap-4">
                  <Mail className="w-6 h-6 text-primary" />
                  <a href="mailto:hello@paired.com" className="hover:underline">hello@paired.com</a>
                </div>
                <div className="flex items-center gap-4">
                  <MessageSquare className="w-6 h-6 text-primary" />
                  <p>Book a consultation call</p>
                </div>
                <Button className="w-full" asChild><a href="#">Schedule a Meeting</a></Button>
              </CardContent>
            </Card>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
