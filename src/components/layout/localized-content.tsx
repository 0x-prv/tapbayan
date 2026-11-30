"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";

import { useLanguage } from "./language-provider";

const translations: Record<string, string> = {
  Home: "Home",
  Products: "Mga Produkto",
  Solutions: "Mga Solusyon",
  About: "Tungkol sa Amin",
  Contact: "Kontakin Kami",
  "How It Works": "Paano Gumagana",
  Breadcrumb: "Breadcrumb",
  "Tapbayan Products": "Mga Produkto ng Tapbayan",
  "Smart products.": "Matalinong produkto.",
  "Meaningful connections.": "Makabuluhang koneksyon.",
  "Custom Branding": "Custom na Branding",
  "NFC Technology": "NFC Technology",
  "Premium Presentation": "Premium na Presentasyon",
  "Our Collection": "Ang Aming Collection",
  "Explore Our": "Tingnan ang Aming",
  "NFC Solutions": "NFC Solutions",
  "Your Brand, Your Experience": "Iyong Brand, Iyong Karanasan",
  "Let's create something": "Gumawa tayo ng isang bagay",
  "for your business.": "para sa iyong negosyo.",
  "Get a Custom Quote": "Humingi ng Custom na Quote",
  "Place your order.": "Ipadala ang iyong order.",
  "We'll handle the next step.": "Kami na ang bahala sa susunod na hakbang.",
  "Choose Tapbayan Cards or Tapbayan Pets, enter your delivery details, and we'll contact you to confirm your order.": "Piliin ang Tapbayan Cards o Tapbayan Pets, ilagay ang iyong delivery details, at makikipag-ugnayan kami para kumpirmahin ang iyong order.",
  "Solutions for Modern Businesses": "Mga Solution para sa Modernong Negosyo",
  "Explore Solutions": "Tingnan ang mga Solution",
  "Discuss Your Business": "Pag-usapan ang Iyong Negosyo",
  "Business Solutions": "Mga Solution sa Negosyo",
  "Choose Your Product": "Piliin ang Iyong Produkto",
  "Personalize Your Experience": "I-personalize ang Iyong Karanasan",
  "Tap & Connect": "I-tap at Kumonekta",
  "Google Reviews": "Google Reviews",
  "Digital Menus": "Digital Menus",
  "Booking Pages": "Booking Pages",
  "Digital Profiles": "Digital Profiles",
  "For Businesses": "Para sa mga Negosyo",
  "For Professionals": "Para sa mga Professional",
  "About Tapbayan": "Tungkol sa Tapbayan",
  "Built for a world": "Ginawa para sa mundong",
  "that connects.": "kumokonekta.",
  "Our Story": "Ang Aming Kuwento",
  "Our Purpose": "Ang Aming Layunin",
  "Our Mission": "Ang Aming Misyon",
  "Our Vision": "Ang Aming Bisyon",
  "What Guides Us": "Ang Gumagabay sa Amin",
  Simplicity: "Kasimplehan",
  "Thoughtful Design": "Maingat na Disenyo",
  "Practical Innovation": "Praktikal na Inobasyon",
  "Connect With Tapbayan": "Kumonekta sa Tapbayan",
  "Let's explore": "Tuklasin natin",
  "what's possible.": "ang mga posibilidad.",
  "Contact Tapbayan": "Kontakin ang Tapbayan",
  "Let's create": "Gumawa tayo ng",
  "smarter connections.": "mas matalinong koneksyon.",
  "Before You Inquire": "Bago Mag-Inquire",
  "Have questions?": "May mga tanong?",
  "We're here to discuss.": "Narito kami para makipag-usap.",
  "Explore NFC Products": "Tingnan ang NFC Products",
  "Learn More": "Alamin Pa",
  "View Products": "Tingnan ang mga Produkto",
  "View Solutions": "Tingnan ang mga Solution",
  "Loading inquiry form...": "Ikinakarga ang inquiry form...",
  "Cafés & Restaurants": "Mga Café at Restaurant",
  "Café / Restaurant": "Café / Restaurant",
  "Ready to Connect?": "Handa nang Kumonekta?",
  "Get a Quote": "Humingi ng Quote",
  "Every business deserves": "BAWAT NEGOSYO,",
  "a smarter connection.": "MAS MATALINONG KONEKSYON.",
  "Industries We Serve": "Mga Industriyang Pinaglilingkuran Namin",
  "Built around": "Nakatuon sa",
  "your customers.": "iyong mga customer.",
  "Explore how Tapbayan can support different customer-facing environments and help visitors reach the information that matters to your business.": "Tuklasin kung paano makakatulong ang Tapbayan sa iba't ibang lugar na pinupuntahan ng customer at matutulungan ang mga bisita na maabot ang mahalagang impormasyon para sa iyong negosyo.",
  "Flexible NFC Destinations": "Flexible na NFC Destination",
  "One tap.": "ISANG TAP.",
  "Your destination.": "IYONG DESTINATION.",
  "Each Tapbayan display can be configured to direct compatible smartphones to a selected digital destination, depending on your business needs.": "Maaaring i-configure ang bawat Tapbayan display para dalhin ang compatible na smartphone sa piniling digital destination, ayon sa pangangailangan ng iyong negosyo.",
  "Whether you want customers to view a menu, visit your review page, or discover your services, the experience starts with a tap.": "Gusto mo mang tingnan ng mga customer ang menu, puntahan ang review page, o tuklasin ang iyong serbisyo, nagsisimula ang karanasan sa isang tap.",
  "Review Pages": "Mga Review Page",
  "Make your business review page easier to access.": "Gawing mas madaling puntahan ang review page ng iyong negosyo.",
  "Connect guests to your online menu or catalog.": "Ikonekta ang mga bisita sa iyong online menu o catalog.",
  "Booking Links": "Mga Booking Link",
  "Help customers find your reservation or appointment page.": "Tulungan ang mga customer na mahanap ang reservation o appointment page.",
  "Social Profiles": "Mga Social Profile",
  "Give customers a direct path to your online community.": "Bigyan ang mga customer ng direktang daan patungo sa iyong online community.",
  "Let's Connect": "Kumonekta Tayo",
  "Have a different": "May iba ka bang",
  "business in mind?": "negosyo sa isip?",
  "Tapbayan is not limited to these industries. Tell us about your business and the digital experience you want to create.": "Hindi limitado sa mga industriyang ito ang Tapbayan. Ikuwento sa amin ang iyong negosyo at ang digital na karanasang gusto mong likhain.",
  "Request a Custom Solution": "Humingi ng Custom na Solution",
  "Small interactions.": "MUNTING UGNAYAN.",
  "Bigger possibilities.": "MALALAKING POSIBILIDAD.",
  "Every day, businesses interact with customers across counters, tables, reception areas, and storefronts. These moments offer opportunities to create meaningful digital connections.": "Araw-araw, nakikipag-ugnayan ang mga negosyo sa mga customer sa mga counter, mesa, reception area, at storefront. Nagbibigay ang mga sandaling ito ng pagkakataong bumuo ng makabuluhang digital na koneksyon.",
  "Tapbayan was conceived around a simple idea: make it easier for customers to discover a business's online presence through a physical NFC-enabled display.": "Nabuo ang Tapbayan mula sa isang simpleng ideya: gawing mas madali para sa mga customer na makita ang online presence ng negosyo sa pamamagitan ng isang physical NFC-enabled display.",
  "Our product concept combines customizable branding, modern presentation, and NFC technology in one practical tabletop solution.": "Pinagsasama ng aming product concept ang customizable branding, modernong presentasyon, at NFC technology sa isang praktikal na tabletop solution.",
  "Product concept visualization": "Concept visualization ng produkto",
  "Technology with": "Teknolohiya na may",
  "a purpose.": "layunin.",
  "Make connections simpler.": "Gawing mas simple ang mga koneksyon.",
  "To develop accessible, well-designed NFC solutions that help businesses connect customers with useful digital information and experiences.": "Bumuo ng accessible at mahusay na dinisenyong NFC solutions na tumutulong sa mga negosyo na ikonekta ang mga customer sa kapaki-pakinabang na digital na impormasyon at karanasan.",
  "A smarter everyday experience.": "Mas matalinong pang-araw-araw na karanasan.",
  "To help make NFC-powered interactions a familiar, convenient part of everyday customer experiences across Philippine businesses.": "Tumulong na gawing pamilyar at maginhawang bahagi ng pang-araw-araw na karanasan ng customer ang NFC-powered interactions sa mga negosyong Pilipino.",
  "Simple principles.": "Mga simpleng prinsipyo.",
  "Thoughtful solutions.": "Maingat na solutions.",
  "Technology should feel effortless. We focus on making digital connections easier for businesses and their customers.": "Dapat maging simple ang teknolohiya. Nakatuon kami sa pagpapadali ng digital na koneksyon para sa mga negosyo at customer.",
  "We believe everyday business tools should look professional, complement your brand, and serve a clear purpose.": "Naniniwala kami na dapat propesyonal ang hitsura ng mga pang-araw-araw na business tool, bumagay sa iyong brand, at may malinaw na layunin.",
  "We explore accessible NFC solutions that bring physical customer interactions closer to useful digital experiences.": "Tinutuklas namin ang accessible na NFC solutions na naglalapit sa physical na pakikipag-ugnayan ng customer sa kapaki-pakinabang na digital na karanasan.",
  "Interested in a custom NFC display for your business? We'd love to hear about your ideas.": "Interesado sa custom na NFC display para sa iyong negosyo? Gusto naming marinig ang iyong mga ideya.",
  "Get in Touch": "Makipag-ugnayan",
  "Simple by Design": "Simple sa Disenyo",
  "Smarter connections.": "Mas matalinong koneksyon.",
  "Discover how Tapbayan NFC products connect physical interactions to useful digital experiences, from business pages to personalized professional profiles.": "Tuklasin kung paano ikinokonekta ng Tapbayan NFC products ang physical na pakikipag-ugnayan sa kapaki-pakinabang na digital na karanasan, mula business pages hanggang personalized professional profiles.",
  "Explore the Process": "Tingnan ang Proseso",
  "The Process": "Ang Proseso",
  "Three simple steps.": "Tatlong simpleng hakbang.",
  "Choose your product, customize your destination, and connect with a tap.": "Piliin ang iyong produkto, i-customize ang destination, at kumonekta sa isang tap.",
  "Select an NFC product that fits your business or professional use case.": "Pumili ng NFC product na angkop sa iyong negosyo o propesyonal na gamit.",
  "Discuss your branding and choose the digital destination you want your NFC product to open.": "Pag-usapan ang iyong branding at piliin ang digital destination na bubuksan ng iyong NFC product.",
  "Use a compatible smartphone to tap your product and open its configured digital destination.": "Gumamit ng compatible na smartphone para i-tap ang iyong produkto at buksan ang naka-configure nitong digital destination.",
  "Where Can It Lead?": "Saan Ito Maaaring Magdala?",
  "One tap. Many possibilities.": "Isang tap. Maraming posibilidad.",
  "Configure your NFC product to connect people to the information that matters.": "I-configure ang iyong NFC product para ikonekta ang mga tao sa mahalagang impormasyon.",
  "Make every tap count.": "Gawing mahalaga ang bawat tap.",
  "Tell us about your business or professional needs and explore a customized Tapbayan NFC experience.": "Ikuwento sa amin ang iyong negosyo o propesyonal na pangangailangan at tuklasin ang customized na Tapbayan NFC experience.",
  "Discover thoughtfully designed NFC solutions that make it easier for customers to connect with your business through a simple tap.": "Tuklasin ang maingat na dinisenyong NFC solutions na nagpapadali sa pagkonekta ng mga customer sa iyong negosyo sa isang simpleng tap.",
  "Explore our product concept and contact us to discuss your business requirements.": "Tingnan ang aming product concept at kontakin kami para pag-usapan ang pangangailangan ng iyong negosyo.",
  "Product information will be available soon.": "Malapit nang maging available ang impormasyon ng produkto.",
  "Product images are concept visualizations. Specifications, customization, and availability are subject to confirmation.": "Mga concept visualization ang product images. Kailangang kumpirmahin ang specifications, customization, at availability.",
  "Have a specific design or customer experience in mind? Tell us about your business and let's discuss the possibilities.": "May partikular ka bang disenyo o customer experience sa isip? Ikuwento sa amin ang iyong negosyo at pag-usapan natin ang mga posibilidad.",
  "Custom-Made for Your Brand": "Custom para sa Iyong Brand",
  "Product Features": "Mga Feature ng Produkto",
  "Where It Works": "Saan Ito Gumagana",
  "Made for customer-facing businesses.": "Ginawa para sa mga negosyong pinupuntahan ng customer.",
  "Place your Tapbayan display where customers can easily discover and interact with your business.": "Ilagay ang iyong Tapbayan display kung saan madali itong makikita at magagamit ng mga customer.",
  "Contact us to learn more about this upcoming product.": "Kontakin kami para malaman ang higit pa tungkol sa paparating na produktong ito.",
  "Request details about customization, pricing, and product availability. Final specifications are subject to confirmation.": "Humingi ng detalye tungkol sa customization, pricing, at availability ng produkto. Kailangang kumpirmahin ang final specifications.",
  "Product visuals are conceptual. Final materials, dimensions, NFC performance, and customization options are subject to prototype testing and confirmation.": "Conceptual ang product visuals. Kailangang kumpirmahin sa prototype testing ang final materials, dimensions, NFC performance, at customization options.",
  "Have an idea for your business? Tell us about your brand and discover how a customized Tapbayan NFC display could support your customer experience.": "May ideya ka ba para sa iyong negosyo? Ikuwento sa amin ang iyong brand at tuklasin kung paano makakatulong ang customized na Tapbayan NFC display sa iyong customer experience.",
  "Explore the information below to understand what Tapbayan offers and how our NFC display concept works.": "Tingnan ang impormasyon sa ibaba para maunawaan ang alok ng Tapbayan at kung paano gumagana ang aming NFC display concept.",
  "Learn about our customizable acrylic display concept.": "Alamin ang aming customizable acrylic display concept.",
  "Discover possible applications for your industry.": "Tuklasin ang mga posibleng gamit para sa iyong industriya.",
  "Understand the NFC tap experience and device compatibility.": "Unawain ang NFC tap experience at compatibility ng device.",
  "Your full name": "Iyong buong pangalan",
  "Your business name": "Pangalan ng iyong negosyo",
  "Leave this field empty": "Iwanang walang laman ang field na ito",
  "Discuss your branding and digital destination. Your NFC product can be configured to open a business link or personalized profile page.": "Pag-usapan ang iyong branding at digital destination. Maaaring i-configure ang iyong NFC product para buksan ang business link o personalized profile page.",
  "Tap the NFC product with a compatible smartphone to open its configured digital destination in your browser.": "I-tap ang NFC product gamit ang compatible na smartphone para buksan ang naka-configure nitong digital destination sa browser.",
  "Give customers convenient access to your business review page.": "Bigyan ang mga customer ng maginhawang access sa review page ng iyong negosyo.",
  "Connect guests to your online menu or product catalog.": "Ikonekta ang mga bisita sa iyong online menu o product catalog.",
  "Help visitors access reservations and appointment links.": "Tulungan ang mga bisita na ma-access ang reservations at appointment links.",
  "Share contact information, websites, and social media links through a personalized landing page.": "Ibahagi ang contact information, websites, at social media links sa pamamagitan ng personalized landing page.",
  "Place a branded NFC display at your counter, reception area, or table. Customers can tap to open your selected business destination.": "Maglagay ng branded NFC display sa counter, reception area, o mesa. Maaaring i-tap ito ng mga customer para buksan ang pinili mong business destination.",
  "Share your professional identity with a tap. A compatible smartphone opens your personalized landing page, where visitors can access your contact details and important links.": "Ibahagi ang iyong professional identity sa isang tap. Bubuksan ng compatible na smartphone ang personalized landing page kung saan maa-access ang iyong contact details at mahahalagang link.",
  "Digital menus and catalogs": "Mga digital menu at catalog",
  "Google review pages": "Mga Google review page",
  "Booking and social links": "Mga booking at social link",
  "Personalized profile page": "Personalized profile page",
  "Contact and business information": "Contact at impormasyon ng negosyo",
  "Website and social media links": "Website at social media links",
  "Images are concept visualizations. Final product design, customization, and availability are subject to confirmation.": "Mga concept visualization ang images. Kailangang kumpirmahin ang final product design, customization, at availability.",
  "NFC compatibility depends on the smartphone, operating system, and device settings. A QR code can provide an alternative when included in the final product.": "Nakadepende ang NFC compatibility sa smartphone, operating system, at device settings. Maaaring maging alternatibo ang QR code kung kasama ito sa final product.",
  "Smart Tabletop Solutions": "Matalinong Tabletop Solutions",
  "Turn every tap into a business opportunity.": "Gawing oportunidad sa negosyo ang bawat tap.",
  "A premium, customizable acrylic tabletop NFC display concept designed to help customers access your digital menus, reviews, booking pages, social media profiles, and other business destinations with a simple tap.": "Isang premium at customizable na acrylic tabletop NFC display concept para ma-access ng mga customer ang iyong digital menus, reviews, booking pages, social media profiles, at iba pang business destination sa isang tap.",
  "Custom Business Branding": "Custom na Branding ng Negosyo",
  "NFC Tap Experience": "NFC Tap Experience",
  "Premium Tabletop Design": "Premium na Tabletop Design",
  "Flexible Digital Destinations": "Flexible na Digital Destinations",
  "Hotels & Staycations": "Mga Hotel at Staycation",
  "Cafes & Restaurants": "Mga Café at Restaurant",
  "Salons & Spas": "Mga Salon at Spa",
  "Retail Stores": "Mga Retail Store",
  "Reception Areas": "Mga Reception Area",
  "Smart Business Cards": "Matalinong Business Cards",
  "Your professional profile, shared with one tap.": "Ang iyong professional profile, naibabahagi sa isang tap.",
  "A customizable NFC business card concept that opens your personalized digital landing page on a compatible smartphone. Share your professional identity, contact information, website, social media profiles, and business details without relying on traditional paper business cards.": "Isang customizable na NFC business card concept na nagbubukas ng iyong personalized digital landing page sa compatible na smartphone. Ibahagi ang iyong professional identity, contact information, website, social media profiles, at business details nang hindi umaasa sa tradisyonal na paper business card.",
  "Business Owners": "Mga May-ari ng Negosyo",
  Entrepreneurs: "Mga Entrepreneur",
  Freelancers: "Mga Freelancer",
  "Real Estate Professionals": "Mga Real Estate Professional",
  "Sales Professionals": "Mga Sales Professional",
  "Networking Events": "Mga Networking Event",
  "Coming Soon": "Malapit na",
  "Live": "Live",
  "Visit Tapbayan Cards": "Bisitahin ang Tapbayan Cards",
  "Visit Tapbayan Pets": "Bisitahin ang Tapbayan Pets",
  "Custom Inquiry": "Custom na Inquiry",
  "Ask About This Product": "Magtanong Tungkol sa Produkto",
  "Product Overview": "Pangkalahatang-ideya ng Produkto",
  "NFC Acrylic Tabletop Display": "NFC Acrylic Tabletop Display",
  "Tapbayan Cards": "Tapbayan Cards",
  "Tapbayan Pets": "Tapbayan Pets",
  "NFC Pet Tags": "NFC Pet Tags",
  "A simple tap to a public pet profile.": "Isang simpleng tap para sa public pet profile.",
  "An NFC pet tag that opens a public pet profile page on a compatible smartphone.": "Isang NFC pet tag na nagbubukas ng public pet profile page sa compatible na smartphone.",
  "Public Pet Profile": "Public Pet Profile",
  "Share a public profile page with your pet's important information.": "Ibahagi ang public profile page na may mahalagang impormasyon tungkol sa iyong alaga.",
  "A compatible NFC-enabled smartphone can open the pet profile through a simple tap.": "Maaaring buksan ng compatible na NFC-enabled smartphone ang pet profile sa isang simpleng tap.",
  "Profile Link on the Tag": "Profile Link sa Tag",
  "Keep the profile link available from the NFC pet tag.": "Panatilihing available ang profile link mula sa NFC pet tag.",
  "Pet Owners": "Mga Nag-aalaga ng Alagang Hayop",
  "Dogs & Cats": "Mga Aso at Pusa",
  "Everyday Walks": "Pang-araw-araw na Paglalakad",
  "Personalized Digital Landing Page": "Personalized Digital Landing Page",
  "One-Tap Profile Access": "Access sa Profile sa Isang Tap",
  "Contact Sharing": "Pagbabahagi ng Contact",
  "Professional Online Presence": "Propesyonal na Online Presence",
  "Present your name, profile photo, professional role, business information, and important links in one convenient digital profile.": "Ipakita ang iyong pangalan, profile photo, propesyonal na tungkulin, impormasyon ng negosyo, at mahahalagang link sa isang maginhawang digital profile.",
  "A compatible NFC-enabled smartphone can open your digital profile through a simple tap.": "Maaaring buksan ng compatible na NFC-enabled smartphone ang iyong digital profile sa isang simpleng tap.",
  "Make it easier for people to access your phone number, email address, and contact-saving options.": "Gawing mas madali para sa mga tao na ma-access ang iyong phone number, email address, at contact-saving options.",
  "Connect potential clients and business partners to your website, social media accounts, services, and business location.": "Ikonekta ang mga potensyal na client at business partner sa iyong website, social media accounts, serbisyo, at lokasyon ng negosyo.",
  "CafÃ©s & Restaurants": "Mga Café at Restaurant",
  "CafÃ© / Restaurant": "Café / Restaurant",
};

const propNames = new Set([
  "aria-label",
  "title",
  "placeholder",
  "alt",
]);

function normalize(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function LocalizedNode({ node, translate }: { node: ReactNode; translate: (value: string) => string }): ReactNode {
  if (typeof node === "string") {
    const key = normalize(node);
    const translated = translations[key];
    return translated ? node.replace(key, translated) : node;
  }

  if (!isValidElement(node)) return node;

  const elementProps = node.props as Record<string, unknown>;
  const props = Object.fromEntries(
    Object.entries(elementProps).map(([key, value]) => [
      key,
      typeof value === "string" && propNames.has(key)
        ? translate(value)
        : value,
    ])
  );

  if ("children" in props) {
    props.children = Children.map(props.children as ReactNode, (child) =>
      LocalizedNode({ node: child, translate })
    );
  }

  return cloneElement(
    node as ReactElement<Record<string, unknown>>,
    props
  );
}

export function LocalizedContent({ children }: { children: ReactNode }) {
  const { language, t } = useLanguage();
  if (language === "en") return children;

  return (
    <>
      {Children.map(children, (child) =>
        LocalizedNode({
          node: child,
          translate: (value) => t(value, translations[normalize(value)] ?? value),
        })
      )}
    </>
  );
}
