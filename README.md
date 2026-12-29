
# Nobs Autospare

**The Part You Need. The Source We Find.**

Nobs Autospare is an automotive spare-parts sourcing and supply business dedicated to helping customers find the right parts for their vehicles. From everyday replacement components to rare, hard-to-find and discontinued parts, we connect customers with sourcing solutions for a wide range of vehicle makes and models, with delivery solutions extending across Africa.

Our goal is to make finding and obtaining automotive spare parts easier through reliable sourcing, competitive pricing and access to suppliers.

---

## About the Project

This repository contains the website project for Nobs Autospare.

The website is designed to position Nobs Autospare as an automotive parts sourcing specialist rather than just a conventional spare-parts shop. It will provide customers with an accessible way to explore vehicle categories, request parts, learn about the business and understand the sourcing process.

## Technology Stack

- **Next.js** – React framework
- **TypeScript (TSX)** – Type-safe development
- **Tailwind CSS** – Styling and responsive layouts

## Brand Identity

### Tagline

> The Part You Need. The Source We Find.

### Design Direction

The website follows a premium, modern and minimalist automotive design direction, drawing inspiration from the visual presentation of Tesla and Apple.

The overall experience will focus on:

- Clean and spacious layouts.
- Bold, modern typography.
- High-quality automotive photography and video.
- Subtle animations and transitions.
- Professional navigation.
- Responsive design across desktop, tablet and mobile devices.

### Colour Palette

The proposed brand palette is based on navy blue, silver and white.

| Colour | Hex Code | Purpose |
|---|---|---|
| Midnight Navy | `#0B1F3A` | Primary brand colour |
| Deep Steel Blue | `#163B65` | Secondary backgrounds |
| Electric Blue | `#2589D8` | Buttons and highlights |
| Metallic Silver | `#C5CED8` | Borders and supporting details |
| Ice White | `#F4F6F8` | Light backgrounds |

Midnight Navy will be the dominant colour, while Electric Blue will be used selectively for important actions and interactive elements.

---

## Why Choose Nobs Autospare?

Finding the right automotive spare part should not be a frustrating experience. Nobs Autospare aims to simplify the process by helping customers access reliable sourcing solutions for a wide range of vehicle makes and models.

What sets Nobs Autospare apart:

- **Hard-to-Find Parts:** We help customers source rare, difficult-to-find and discontinued automotive components.
- **Wide Vehicle Coverage:** We cater to different vehicle makes and models, from everyday passenger cars to pickups, luxury vehicles and performance cars.
- **Supplier Sourcing Network:** We seek out suitable suppliers to help locate the parts customers need.
- **Competitive Pricing:** We aim to find cost-effective sourcing options without compromising on suitability.
- **Convenient Sourcing Process:** Customers can submit their requirements and let us handle the search process.
- **African Reach:** We aim to make automotive parts more accessible through delivery solutions extending across Africa.

**Our commitment is simple: to help you find the right part, wherever the search may lead.**

---

## Website Structure

The proposed website will include the following pages:

| Page | Route | Description |
|---|---|---|
| Home | `/` | Main landing page |
| Vehicle | `/vehicles` | Vehicle makes and models |
| Find a Part | `/find-a-part` | Submit automotive parts requests |
| Vehicle Categories | `/categories` | Browse vehicle categories |
| Blog | `/blog` | Automotive information and articles |
| About | `/about` | Learn about Nobs Autospare |
| Contact | `/contact` | Contact information and enquiries |
| Support | `/support` | FAQs and customer assistance |
| Location | `/location` | Business location and delivery coverage |
| My Quote | `/my-quote` | Quotation-related information |

---

## Core Services and Features

### Automotive Parts Sourcing

Nobs Autospare aims to source parts for a wide range of vehicles, including:

- Passenger vehicles.
- SUVs and crossovers.
- Pickup trucks.
- Luxury vehicles.
- Sports and performance vehicles.
- Commercial vehicles.
- Older and discontinued vehicle models.

### Rare and Discontinued Parts

One of the business's key differentiators is its focus on helping customers locate rare, hard-to-find and discontinued automotive components through supplier sourcing.

### Find a Part

Customers will be able to submit requests containing relevant vehicle and part information.

The proposed request form may include:

- Vehicle make and model.
- Vehicle year.
- Part name or description.
- Part number, if available.
- VIN or chassis number.
- Preferred part condition.
- Photograph of the required part.
- Delivery country.
- Customer contact details.
- Additional notes.

### Sourcing and Quotation Process

The proposed customer journey:

1. Customer submits a parts request.
2. Nobs Autospare reviews the vehicle and part details.
3. The business searches for suitable suppliers.
4. Availability and pricing are communicated to the customer.
5. The customer reviews and confirms the quotation.
6. Payment and delivery arrangements are made.

The website is initially planned around a sourcing-and-quotation model. A live inventory catalogue, shopping cart and automated checkout are not assumed.

---

## Navigation

The desktop navigation will follow a minimalist structure.

### Main Navigation

- Vehicle
- Find a Part
- Vehicle Categories
- Blog
- About
- Contact

### Utility Icons

- Support
- Location
- My Quote

The company logo will link to the homepage.

The navbar will be sticky, transparent over the homepage hero where appropriate, and transition to a solid navy background when scrolling.

The mobile navigation will use a responsive hamburger menu.

The design intentionally excludes a separate Home link, account icon, shopping cart, language selector and additional utility icons.

---

## Homepage Design

The homepage will feature a cinematic automotive hero section.

The desktop concept includes automotive workshop footage, mechanics working on vehicles, close-ups of components and diagnostic equipment.

The video should:

- Autoplay.
- Be muted.
- Loop continuously.
- Play inline.
- Include a poster image fallback.
- Have a dark overlay to maintain text readability.

The mobile experience will use a separately designed visual composition rather than simply cropping the desktop video.

### Proposed Hero Content

**THE PART YOU NEED.  
THE SOURCE WE FIND.**

From everyday replacements to rare and discontinued automotive parts, we help you find the parts you need.

**Primary CTA:** Find a Part

---

## Blog and Content Strategy

The blog will serve as an automotive knowledge and information centre, helping customers understand vehicle components, maintenance and the parts-sourcing process.

### Proposed Categories

1. Automotive Maintenance & Care
2. Understanding Car Parts
3. Rare & Discontinued Parts
4. Vehicle Guides
5. Parts Sourcing & Delivery
6. Company News & Updates

### Initial Article Ideas

- Where Can You Find Discontinued Car Parts?
- OEM vs Aftermarket: Which Spare Part Should You Choose?
- How to Identify the Correct Spare Part for Your Vehicle.
- Why Your Vehicle's VIN Matters When Sourcing Parts.
- How International Automotive Parts Sourcing Works.
- Keeping Older Vehicles on the Road: Finding Rare Components.
- Ford Ranger: Understanding Common Replacement Parts.
- Signs Your Vehicle May Need New Suspension Components.

Blog content should be original, researched and fact-checked using reliable automotive manufacturers and aftermarket technical resources.

---

## Development Principles

- Use reusable and maintainable components.
- Follow responsive design principles.
- Maintain consistent branding across all pages.
- Prioritise accessibility and usability.
- Use relevant, high-quality automotive imagery.
- Keep animations subtle and purposeful.
- Do not invent company information, contact details or delivery promises.
- Protect customer information and submitted files.
- Confirm business requirements before implementing advanced features.

---

## Getting Started

Install project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Production Build

```bash
npm run build
```

Run the production application:

```bash
npm run start
```

These commands assume the project uses the standard npm scripts generated by Next.js. Check `package.json` if the repository uses a different package manager or script configuration.

---

## Project Status

The business positioning, initial website structure, technology stack, design direction, navigation, Find a Part concept, blog strategy and brand identity have been discussed.

The navy-blue colour palette is currently proposed.

Individual website modules and their functionality will be planned and finalised before implementation.

---

**Nobs Autospare**  
*The Part You Need. The Source We Find.*
