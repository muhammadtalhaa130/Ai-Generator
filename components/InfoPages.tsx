import React from 'react';
import { Users, Target, Award, Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from './Button';

export const AboutPage: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 py-16">
    <h1 className="text-5xl font-bold mb-8 text-primary">About Us</h1>
    <p className="text-xl text-gray-600 mb-8 leading-relaxed">
      Welcome to AI Generator, where imagination meets intelligence. We are a premier platform dedicated to transforming the way digital content is created using state-of-the-art Artificial Intelligence.
    </p>
    <p className="text-lg text-gray-600 mb-12 leading-relaxed">
      Our team consists of passionate engineers, designers, and AI specialists working together to democratize access to high-end generative technology. We believe that everyone should have the ability to bring their creative visions to life instantly, without the need for complex software or expensive hardware.
    </p>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
      <div className="text-center p-6 bg-neutral rounded-xl">
        <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
          <Users className="text-accent" size={32} />
        </div>
        <h3 className="font-bold text-lg mb-2">Our Team</h3>
        <p className="text-gray-500 text-sm">A global network of innovators committed to excellence.</p>
      </div>
      <div className="text-center p-6 bg-neutral rounded-xl">
        <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
          <Target className="text-accent" size={32} />
        </div>
        <h3 className="font-bold text-lg mb-2">Our Mission</h3>
        <p className="text-gray-500 text-sm">To empower creators with accessible, powerful AI tools.</p>
      </div>
      <div className="text-center p-6 bg-neutral rounded-xl">
        <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
          <Award className="text-accent" size={32} />
        </div>
        <h3 className="font-bold text-lg mb-2">Our Vision</h3>
        <p className="text-gray-500 text-sm">A future where creative expression has no boundaries.</p>
      </div>
    </div>
  </div>
);

export const ContactPage: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 py-16">
    <h1 className="text-5xl font-bold mb-12 text-primary">Contact Us</h1>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
          <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all" placeholder="Your Name" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all" placeholder="you@example.com" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
          <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all" placeholder="How can we help?"></textarea>
        </div>
        <Button variant="primary" className="w-full" icon={<Send size={18} />}>
          Send Message
        </Button>
      </form>

      <div className="space-y-8 py-4">
        <p className="text-gray-600">
          Have questions, suggestions, or need support? We are here to help. Reach out to us through any of the channels below.
        </p>
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-accent">
            <Mail size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Email Us</p>
            <p className="font-medium break-all">Talhasajjad.dev@gmail.com</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-accent">
            <MapPin size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Location</p>
            <p className="font-medium">Global / Remote-based</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const PrivacyPage: React.FC = () => (
  <div className="max-w-3xl mx-auto px-4 py-16">
    <h1 className="text-4xl font-bold mb-8 text-primary">Privacy Policy</h1>
    <div className="prose prose-lg text-gray-600">
      <p className="mb-6 text-sm text-gray-500">Last Updated: October 2025</p>
      
      <p className="mb-6">
        At AI Generator, accessible from our website, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by AI Generator and how we use it.
      </p>
      
      <h3 className="text-xl font-bold text-gray-800 mb-3">Log Files</h3>
      <p className="mb-6">
        AI Generator follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this and a part of hosting services' analytics. The information collected by log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable.
      </p>

      <h3 className="text-xl font-bold text-gray-800 mb-3">Cookies and Web Beacons</h3>
      <p className="mb-6">
        Like any other website, AI Generator uses 'cookies'. These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users' experience by customizing our web page content based on visitors' browser type and/or other information.
      </p>

      <h3 className="text-xl font-bold text-gray-800 mb-3">Google DoubleClick DART Cookie</h3>
      <p className="mb-6">
        Google is one of a third-party vendor on our site. It also uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to our site and other sites on the internet. However, visitors may choose to decline the use of DART cookies by visiting the Google ad and content network Privacy Policy at the following URL – <a href="https://policies.google.com/technologies/ads" className="text-accent underline">https://policies.google.com/technologies/ads</a>
      </p>

      <h3 className="text-xl font-bold text-gray-800 mb-3">Advertising Partners Privacy Policies</h3>
      <p className="mb-6">
        You may consult this list to find the Privacy Policy for each of the advertising partners of AI Generator. Third-party ad servers or ad networks uses technologies like cookies, JavaScript, or Web Beacons that are used in their respective advertisements and links that appear on AI Generator, which are sent directly to users' browser. They automatically receive your IP address when this occurs. These technologies are used to measure the effectiveness of their advertising campaigns and/or to personalize the advertising content that you see on websites that you visit.
      </p>
      
      <h3 className="text-xl font-bold text-gray-800 mb-3">Third Party Privacy Policies</h3>
      <p className="mb-6">
        AI Generator's Privacy Policy does not apply to other advertisers or websites. Thus, we are advising you to consult the respective Privacy Policies of these third-party ad servers for more detailed information. It may include their practices and instructions about how to opt-out of certain options.
      </p>

      <h3 className="text-xl font-bold text-gray-800 mb-3">CCPA Privacy Rights (Do Not Sell My Personal Information)</h3>
      <p className="mb-6">
        Under the CCPA, among other rights, California consumers have the right to request that a business that collects a consumer's personal data disclose the categories and specific pieces of personal data that a business has collected about consumers.
      </p>

      <h3 className="text-xl font-bold text-gray-800 mb-3">GDPR Data Protection Rights</h3>
      <p className="mb-6">
        We would like to make sure you are fully aware of all of your data protection rights. Every user is entitled to the following: The right to access, the right to rectification, the right to erasure, the right to restrict processing, the right to object to processing, and the right to data portability.
      </p>
    </div>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="max-w-3xl mx-auto px-4 py-16">
    <h1 className="text-4xl font-bold mb-8 text-primary">Terms & Conditions</h1>
    <div className="prose prose-lg text-gray-600">
      <p className="mb-6">Welcome to AI Generator! These terms and conditions outline the rules and regulations for the use of AI Generator's Website.</p>
      
      <h3 className="text-xl font-bold text-gray-800 mb-3">1. Acceptance of Terms</h3>
      <p className="mb-6">
        By accessing this website we assume you accept these terms and conditions. Do not continue to use AI Generator if you do not agree to take all of the terms and conditions stated on this page.
      </p>
      
      <h3 className="text-xl font-bold text-gray-800 mb-3">2. Cookies</h3>
      <p className="mb-6">
        We employ the use of cookies. By accessing AI Generator, you agreed to use cookies in agreement with the AI Generator's Privacy Policy. Most interactive websites use cookies to let us retrieve the user's details for each visit.
      </p>
      
      <h3 className="text-xl font-bold text-gray-800 mb-3">3. License</h3>
      <p className="mb-6">
        Unless otherwise stated, AI Generator and/or its licensors own the intellectual property rights for all material on AI Generator. All intellectual property rights are reserved. You may access this from AI Generator for your own personal use subjected to restrictions set in these terms and conditions.
      </p>
      
      <h3 className="text-xl font-bold text-gray-800 mb-3">4. User Content</h3>
      <p className="mb-6">
        In these Website Standard Terms and Conditions, "Your Content" shall mean any audio, video text, images or other material you choose to generate or display on this Website. By using our service, you grant us the right to process your inputs to generate the requested output. You agree not to generate content that is unlawful, harmful, or violates the rights of others.
      </p>

      <h3 className="text-xl font-bold text-gray-800 mb-3">5. Disclaimer</h3>
      <p className="mb-6">
        To the maximum extent permitted by applicable law, we exclude all representations, warranties and conditions relating to our website and the use of this website. Nothing in this disclaimer will: limit or exclude our or your liability for death or personal injury; limit or exclude our or your liability for fraud or fraudulent misrepresentation.
      </p>
    </div>
  </div>
);