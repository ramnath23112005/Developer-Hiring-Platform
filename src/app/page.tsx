'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Code2, Trophy, Users, BarChart3, Shield, LayoutDashboard,
  ArrowRight, Star, CheckCircle, Play, BookOpen, Building2,
  ChevronRight, Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';

const stats = [
  { value: '500+', label: 'Total Challenges' },
  { value: '50K+', label: 'Active Users' },
  { value: '200+', label: 'Contests Held' },
  { value: '5K+', label: 'Placements' },
];

const features = [
  { icon: Code2, title: 'Real-time Code Editor', description: 'Built-in IDE with syntax highlighting, auto-completion, and multi-language support for a seamless coding experience.' },
  { icon: Sparkles, title: 'AI-Powered Assessments', description: 'Smart evaluation system that analyzes code quality, efficiency, and provides personalized feedback.' },
  { icon: Trophy, title: 'Live Contests', description: 'Compete in real-time coding contests with participants worldwide and climb the leaderboard.' },
  { icon: BarChart3, title: 'Smart Rankings', description: 'ELO-based ranking system that accurately reflects your skill level across different domains.' },
  { icon: Shield, title: 'Anti-Cheating', description: 'Advanced plagiarism detection and proctoring to ensure fair competition for everyone.' },
  { icon: Building2, title: 'Company Dashboard', description: 'Dedicated tools for recruiters to assess candidates, schedule interviews, and manage hiring.' },
];

const steps = [
  { number: '01', title: 'Sign Up', description: 'Create your account and set up your developer profile. Choose your areas of expertise.', icon: Users },
  { number: '02', title: 'Practice & Compete', description: 'Solve challenges, participate in contests, and improve your coding skills.', icon: Code2 },
  { number: '03', title: 'Get Hired', description: 'Get discovered by top companies and land your dream developer job.', icon: Star },
];

const companies = [
  'Google', 'Microsoft', 'Amazon', 'Meta', 'Apple', 'Netflix', 'Spotify', 'Stripe',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background pb-20 pt-16 sm:pb-32 sm:pt-24">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(45%_40%_at_50%_60%,hsl(var(--primary)/0.15),transparent)]" />
            <div className="absolute right-0 top-0 h-72 w-72 translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-72 w-72 -translate-x-1/2 translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
          </div>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mx-auto max-w-3xl text-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary"
              >
                <Sparkles className="h-4 w-4" />
                <span>New: AI-Powered Code Reviews</span>
              </motion.div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                Code, Compete,{' '}
                <span className="bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
                  Get Hired
                </span>
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground sm:text-xl">
                The ultimate platform for developers to showcase their skills, compete in coding contests,
                and connect with top tech companies worldwide.
              </p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
              >
                <Link href="/register">
                  <Button size="lg" className="group h-12 gap-2 px-8 text-base">
                    Get Started Free
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link href="/challenges">
                  <Button size="lg" variant="outline" className="h-12 gap-2 px-8 text-base">
                    Explore Challenges
                    <BookOpen className="h-4 w-4" />
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section className="border-y bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-8 md:grid-cols-4"
            >
              {stats.map((stat) => (
                <motion.div key={stat.label} variants={itemVariants} className="text-center">
                  <div className="text-3xl font-bold text-primary sm:text-4xl">{stat.value}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto max-w-2xl text-center"
            >
              <Badge variant="secondary" className="mb-4">Features</Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Everything you need to succeed
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Powerful tools and features designed to help developers grow and companies hire the best talent.
              </p>
            </motion.div>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {features.map((feature) => (
                <motion.div key={feature.title} variants={itemVariants}>
                  <Card className="group h-full border-border/50 transition-all duration-300 hover:border-primary/50 hover:shadow-lg">
                    <CardContent className="p-6">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <feature.icon className="h-6 w-6" />
                      </div>
                      <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto max-w-2xl text-center"
            >
              <Badge variant="secondary" className="mb-4">How It Works</Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Your journey to a tech career
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Three simple steps to showcase your skills and get hired by top companies.
              </p>
            </motion.div>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative mt-16 grid gap-8 md:grid-cols-3"
            >
              <div className="absolute left-1/2 top-1/2 hidden h-0.5 w-2/3 -translate-y-10 bg-gradient-to-r from-primary/20 via-primary to-primary/20 md:block" />
              {steps.map((step, index) => (
                <motion.div key={step.number} variants={itemVariants} className="relative text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-2xl font-bold text-primary-foreground shadow-lg shadow-primary/20">
                    <step.icon className="h-7 w-7" />
                  </div>
                  <Badge variant="outline" className="mb-3">Step {step.number}</Badge>
                  <h3 className="mb-2 text-xl font-semibold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto max-w-2xl text-center"
            >
              <Badge variant="secondary" className="mb-4">Trusted By</Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Leading companies hire from CodeHire
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Top companies trust our platform to find their next great developer.
              </p>
            </motion.div>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-16 grid grid-cols-2 items-center gap-8 md:grid-cols-4"
            >
              {companies.map((company, index) => (
                <motion.div
                  key={company}
                  variants={itemVariants}
                  className="flex items-center justify-center"
                >
                  <div className="flex h-16 w-full items-center justify-center rounded-xl border bg-background px-6">
                    <span className="text-lg font-bold tracking-tight text-muted-foreground/60 transition-colors hover:text-foreground">
                      {company}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="bg-gradient-to-br from-primary/10 via-primary/5 to-background py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto max-w-3xl text-center"
            >
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to accelerate your career?
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Join thousands of developers who have found their dream jobs through CodeHire.
              </p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
              >
                <Link href="/register">
                  <Button size="lg" className="group h-12 gap-2 px-8 text-base">
                    Get Started Free
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="lg" variant="outline" className="h-12 gap-2 px-8 text-base">
                    Sign In
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
