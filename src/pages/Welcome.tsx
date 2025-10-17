import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { GraduationCap, BookOpen, Users, Award, Brain, Target, Sparkles, ChevronDown } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import heroClassroom from '@/assets/hero-classroom.jpg';
import heroLibrary from '@/assets/hero-library.jpg';
import heroOnline from '@/assets/hero-online.jpg';
import heroSuccess from '@/assets/hero-success.jpg';

export default function Welcome() {
  const heroImages = [heroClassroom, heroLibrary, heroOnline, heroSuccess];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [nextImageIndex, setNextImageIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showAuthDialog, setShowAuthDialog] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState<'student' | 'teacher'>('student');
  const [expandedFeature, setExpandedFeature] = useState<number | null>(null);
  const { login, register, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (isAuthenticated && user) {
      navigate(user.role === 'teacher' ? '/teacher-dashboard' : '/student-dashboard');
    }
  }, [isAuthenticated, user, navigate]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setNextImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
      
      setTimeout(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
        setIsTransitioning(false);
      }, 1000);
    }, 6000);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await login(loginEmail, loginPassword);
    if (success) {
      toast({
        title: 'Welcome back!',
        description: 'You have successfully logged in.',
      });
    } else {
      toast({
        title: 'Login failed',
        description: 'Invalid email or password.',
        variant: 'destructive',
      });
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await register(regName, regEmail, regPassword, regRole);
    if (success) {
      toast({
        title: 'Account created!',
        description: 'Welcome to Learntrack.',
      });
    } else {
      toast({
        title: 'Registration failed',
        description: 'User with this email already exists.',
        variant: 'destructive',
      });
    }
  };

  const features = [
    {
      icon: BookOpen,
      title: 'Rich Course Content',
      description: 'Create and access comprehensive courses with assignments and resources',
      details: 'Upload video lectures, create assignments, share documents, and organize learning materials in one place. Teachers can structure courses with modules and lessons, while students get easy access to all their learning resources.'
    },
    {
      icon: Users,
      title: 'Collaborative Learning',
      description: 'Connect teachers and students in an engaging learning environment',
      details: 'Foster interaction through discussion forums, group projects, and peer feedback. Build a community where knowledge sharing and collaboration drive better learning outcomes for everyone.'
    },
    {
      icon: Award,
      title: 'Progress Tracking',
      description: 'Monitor grades and achievements throughout your learning journey',
      details: 'Track assignment submissions, quiz scores, and overall performance with detailed analytics. Earn badges and certificates as you complete milestones and demonstrate mastery of subjects.'
    },
    {
      icon: Brain,
      title: 'Smart Analytics',
      description: 'Gain insights into learning patterns and performance metrics',
      details: 'Access comprehensive dashboards showing engagement levels, time spent on courses, and areas needing improvement. Teachers get insights into class performance to adjust teaching strategies accordingly.'
    },
    {
      icon: Target,
      title: 'Goal-Oriented',
      description: 'Set and achieve educational milestones with structured pathways',
      details: 'Define learning objectives, set deadlines, and track progress toward your goals. The platform helps you stay focused with reminders and progress indicators for each course and assignment.'
    },
    {
      icon: Sparkles,
      title: 'Modern Experience',
      description: 'Enjoy a clean, intuitive interface designed for seamless learning',
      details: 'Navigate effortlessly with our modern, responsive design that works perfectly on any device. Dark mode, customizable layouts, and accessibility features ensure comfort for all users.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Layer 1 */}
        <div 
          className="hero-bg-layer absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
          style={{ 
            backgroundImage: `url(${heroImages[currentImageIndex]})`,
            backgroundAttachment: 'fixed',
            opacity: isTransitioning ? 0 : 1,
            animation: 'slideBackgroundHero 30s linear infinite'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-secondary/85" />
        </div>

        {/* Background Layer 2 - For crossfade effect */}
        <div 
          className="hero-bg-layer absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
          style={{ 
            backgroundImage: `url(${heroImages[nextImageIndex]})`,
            backgroundAttachment: 'fixed',
            opacity: isTransitioning ? 1 : 0,
            animation: 'slideBackgroundHero 30s linear infinite'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-secondary/85" />
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 py-20 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-2xl shadow-2xl mb-6">
            <GraduationCap className="w-12 h-12 text-primary" />
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">
            Welcome to Learntrack
          </h1>
          
          <p className="text-xl md:text-2xl text-white/95 mb-4 max-w-3xl mx-auto">
            Connecting Innovation, Excellence, and Growth
          </p>
          
          <p className="text-lg text-white/80 mb-12 max-w-2xl mx-auto">
            Transform your educational experience with our modern Learning Management System. 
            Whether you're a teacher creating courses or a student pursuing knowledge, Learntrack empowers your journey.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              variant="hero"
              className="text-lg px-8 py-6 h-auto"
              onClick={() => {
                setAuthMode('register');
                setShowAuthDialog(true);
              }}
            >
              <GraduationCap className="w-5 h-5 mr-2" />
              Join as Student
            </Button>
            
            <Button 
              size="lg" 
              variant="secondary"
              className="text-lg px-8 py-6 h-auto"
              onClick={() => {
                setAuthMode('register');
                setShowAuthDialog(true);
              }}
            >
              <Users className="w-5 h-5 mr-2" />
              Join as Teacher
            </Button>
            
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 py-6 h-auto bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20 hover:text-white"
              onClick={() => {
                setAuthMode('login');
                setShowAuthDialog(true);
              }}
            >
              Login
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Why Choose Learntrack?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience a comprehensive learning platform designed to foster growth, 
              collaboration, and excellence in education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer"
                onMouseEnter={(e) => e.currentTarget.classList.add('border-primary')}
                onMouseLeave={(e) => e.currentTarget.classList.remove('border-primary')}
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-primary/20">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{feature.description}</p>
                  
                  {expandedFeature === index && (
                    <div className="mt-4 p-4 bg-muted/50 rounded-lg animate-in slide-in-from-top duration-300">
                      <p className="text-sm text-foreground">{feature.details}</p>
                    </div>
                  )}
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full mt-2 transition-all duration-300"
                    onClick={() => setExpandedFeature(expandedFeature === index ? null : index)}
                  >
                    {expandedFeature === index ? 'Show Less' : 'Learn More'}
                    <ChevronDown 
                      className={`w-4 h-4 ml-2 transition-transform duration-300 ${
                        expandedFeature === index ? 'rotate-180' : ''
                      }`} 
                    />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-muted-foreground mb-10">
            Join thousands of students and teachers already using Learntrack to achieve their educational goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="hero"
              className="text-lg px-8 py-6 h-auto"
              onClick={() => {
                setAuthMode('register');
                setShowAuthDialog(true);
              }}
            >
              Get Started Free
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 py-6 h-auto"
              onClick={() => {
                setAuthMode('login');
                setShowAuthDialog(true);
              }}
            >
              Sign In
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t bg-card">
        <div className="max-w-6xl mx-auto text-center text-muted-foreground">
          <p>&copy; 2025 Learntrack. Connecting Innovation, Excellence, and Growth.</p>
        </div>
      </footer>

      {/* Auth Dialog */}
      <Dialog open={showAuthDialog} onOpenChange={setShowAuthDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {authMode === 'login' ? 'Welcome Back' : 'Create Your Account'}
            </DialogTitle>
            <DialogDescription>
              {authMode === 'login' 
                ? 'Login to access your dashboard' 
                : 'Join Learntrack to start your learning journey'}
            </DialogDescription>
          </DialogHeader>
          
          <Tabs value={authMode} onValueChange={(value) => setAuthMode(value as 'login' | 'register')} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="register">Register</TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-email">Email</Label>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="login-password">Password</Label>
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="••••••••"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" variant="hero" className="w-full">
                  Login
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="register">
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reg-name">Full Name</Label>
                  <Input
                    id="reg-name"
                    type="text"
                    placeholder="John Doe"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reg-email">Email</Label>
                  <Input
                    id="reg-email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reg-password">Password</Label>
                  <Input
                    id="reg-password"
                    type="password"
                    placeholder="••••••••"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reg-role">I am a</Label>
                  <Select value={regRole} onValueChange={(value) => setRegRole(value as 'student' | 'teacher')}>
                    <SelectTrigger id="reg-role">
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">Student</SelectItem>
                      <SelectItem value="teacher">Teacher</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button type="submit" variant="hero" className="w-full">
                  Create Account
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    </div>
  );
}
