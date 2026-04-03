"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="medium"
        sizing="mediumLargeSizeLargeTitles"
        background="none"
        cardStyle="solid"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "Products",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Shopify"
    />
  </div>

  <div id="home" data-section="home">
      <HeroCarouselLogo
      logoText="Premium Selection"
      description="Explore our curated collection of high-quality products. Simple, elegant, and ready for you."
      buttons={[
        {
          text: "View Products",
          href: "#products",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/international-people-autumn-city_1157-31487.jpg?_wi=1",
          imageAlt: "Product 1",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/international-people-autumn-city_1157-31487.jpg?_wi=2",
          imageAlt: "Product 2",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/international-people-autumn-city_1157-31487.jpg?_wi=3",
          imageAlt: "Product 3",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/international-people-autumn-city_1157-31487.jpg?_wi=4",
          imageAlt: "Product 4",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/international-people-autumn-city_1157-31487.jpg?_wi=5",
          imageAlt: "Product 5",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/international-people-autumn-city_1157-31487.jpg?_wi=6",
          imageAlt: "Product 6",
        },
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Classic Item",
          price: "$45",
          variant: "Premium",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-view-back-school-concept-arrangement_23-2148586735.jpg",
        },
        {
          id: "p2",
          name: "Elegant Accessory",
          price: "$25",
          variant: "Standard",
          imageSrc: "http://img.b2bpic.net/free-photo/animated-eraser-climbing-block_23-2149911065.jpg",
        },
        {
          id: "p3",
          name: "Modern Gadget",
          price: "$89",
          variant: "Tech",
          imageSrc: "http://img.b2bpic.net/free-photo/photography-studio-with-equipment-items-arrangement_23-2150254694.jpg",
        },
        {
          id: "p4",
          name: "Comfort Tool",
          price: "$30",
          variant: "Home",
          imageSrc: "http://img.b2bpic.net/free-photo/white-pumpkins-blue-background_23-2149441645.jpg",
        },
        {
          id: "p5",
          name: "Style Upgrade",
          price: "$60",
          variant: "Premium",
          imageSrc: "http://img.b2bpic.net/free-photo/cosmetic-tube_187299-46027.jpg",
        },
        {
          id: "p6",
          name: "Essential Piece",
          price: "$15",
          variant: "Utility",
          imageSrc: "http://img.b2bpic.net/free-photo/view-process-making-pressed-coffee_23-2149709930.jpg",
        },
      ]}
      title="Our Collection"
      description="Hand-picked items for everyday luxury."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Alice",
          role: "Designer",
          company: "Co",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/employee-working-with-trendy-clothes_482257-78860.jpg",
        },
        {
          id: "t2",
          name: "Bob",
          role: "Dev",
          company: "Co",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-artist-portrait_23-2149445986.jpg",
        },
        {
          id: "t3",
          name: "Charlie",
          role: "CEO",
          company: "Co",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-woman-patient-looking-camera-sitting-chair-waiting-room-stomatologic_482257-4045.jpg",
        },
        {
          id: "t4",
          name: "David",
          role: "PM",
          company: "Co",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-woman-wearing-yellow-bandana_273609-13339.jpg",
        },
        {
          id: "t5",
          name: "Eve",
          role: "Lead",
          company: "Co",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-middle-aged-woman-showing-ok-sign_1262-17571.jpg",
        },
      ]}
      title="Happy Customers"
      description="What our users say about us."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      title="Frequently Asked Questions"
      description="Common questions about our products and services."
      faqsAnimation="slide-up"
      faqs={[
        {
          id: "f1",
          title: "How do I place an order?",
          content: "You can browse our catalog and reach out to us via the WhatsApp button on the contact page.",
        },
        {
          id: "f2",
          title: "What payment methods are accepted?",
          content: "We accept various digital payment methods coordinated directly during our WhatsApp chat.",
        },
        {
          id: "f3",
          title: "Do you offer international shipping?",
          content: "Currently, we operate locally but please reach out to discuss specific arrangements.",
        },
        {
          id: "f4",
          title: "Can I return a product?",
          content: "Customer satisfaction is our priority. Please contact us within 7 days of receipt for returns.",
        },
        {
          id: "f5",
          title: "Is my personal data secure?",
          content: "Yes, we handle all your information with strict confidentiality according to our privacy policy.",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Contact Us"
      title="Need Help?"
      description="Reach out to us on WhatsApp and we'll be happy to assist you with your order."
      buttonText="Chat on WhatsApp"
      onSubmit={(email) => window.open('https://wa.me/1234567890', '_blank')}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/international-people-autumn-city_1157-31487.jpg?_wi=7"
      columns={[
        {
          title: "Store",
          items: [
            {
              label: "Shop",
              href: "#products",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
