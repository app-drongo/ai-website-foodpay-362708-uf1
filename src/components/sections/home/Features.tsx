'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Utensils, CreditCard, Clock, Shield, MapPin, Smartphone, ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  sectionTitle: 'Everything You Need in One App',
  sectionSubtitle: 'From craving to satisfaction in minutes, with payments that just work',
  ctaText: 'Download Now',
  ctaHref: '/download',
  features: [
    {
      id: 'food-delivery',
      icon: 'Utensils',
      title: 'Food Delivery',
      description:
        'Order from thousands of restaurants with real-time tracking and lightning-fast delivery',
      badge: 'Popular',
    },
    {
      id: 'secure-payments',
      icon: 'CreditCard',
      title: 'Secure Payments',
      description:
        'Pay with confidence using our encrypted payment system with multiple payment options',
      badge: 'Secure',
    },
    {
      id: 'quick-delivery',
      icon: 'Clock',
      title: 'Quick Delivery',
      description:
        'Get your food delivered in 30 minutes or less with our optimized delivery network',
      badge: 'Fast',
    },
    {
      id: 'fraud-protection',
      icon: 'Shield',
      title: 'Fraud Protection',
      description: 'Advanced security measures protect every transaction with 24/7 monitoring',
      badge: 'Protected',
    },
    {
      id: 'live-tracking',
      icon: 'MapPin',
      title: 'Live Tracking',
      description: 'Track your order in real-time from kitchen to your doorstep with precise GPS',
      badge: 'Live',
    },
    {
      id: 'mobile-first',
      icon: 'Smartphone',
      title: 'Mobile First',
      description: 'Seamless experience across all devices with our intuitive mobile-first design',
      badge: 'Smart',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Utensils,
      CreditCard,
      Clock,
      Shield,
      MapPin,
      Smartphone,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Utensils;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => (
            <Card
              key={feature.id}
              className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-300 group"
            >
              <CardContent className="p-8">
                {/* Icon and Badge */}
                <div className="flex items-start justify-between mb-6">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-primary/5 border border-border rounded-2xl p-8 sm:p-12 max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">Ready to get started?</h3>
            <p className="text-muted-foreground mb-8">
              Join millions of users who trust our super app for their daily food and payment needs.
            </p>
            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 group"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
