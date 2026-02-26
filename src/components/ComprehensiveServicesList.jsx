import React from 'react';
import { motion } from 'framer-motion';
import { Megaphone, MonitorSmartphone, CalendarCheck, FolderKanban, Database, FileText, PhoneForwarded, Phone, HeartHandshake as Handshake, HeartHandshake, Briefcase, Users, Calculator, Factory } from 'lucide-react';
import ServiceCard from './ServiceCard';

function ComprehensiveServicesList() {
  const serviceCategories = [
    {
      title: "Digital Marketing Solutions",
      icon: Megaphone,
      description: "Amplify your brand voice and reach your target audience effectively.",
      services: [
        "Social Media Management",
        "Search Engine Optimization (SEO)",
        "Content Marketing",
        "Email Marketing",
        "Paid Advertising (PPC)",
        "Social Media Advertising"
      ]
    },
    {
      title: "Technical Support",
      icon: MonitorSmartphone,
      description: "Keep your systems running smoothly with expert technical assistance.",
      services: [
        "Help Desk Support",
        "IT Troubleshooting",
        "Software Installation & Updates",
        "Network Maintenance",
        "Cybersecurity Basics"
      ]
    },
    {
      title: "Administrative Support",
      icon: CalendarCheck,
      description: "Reclaim your time by delegating day-to-day operational tasks.",
      services: [
        "Email Management",
        "Calendar Scheduling",
        "Data Entry",
        "Travel Arrangements",
        "Document Preparation"
      ]
    },
    {
      title: "Project Coordination",
      icon: FolderKanban,
      description: "Ensure your projects stay on track, on time, and within budget.",
      services: [
        "Task Management",
        "Timeline Tracking",
        "Resource Allocation",
        "Team Communication",
        "Progress Reporting"
      ]
    },
    {
      title: "Database Management",
      icon: Database,
      description: "Organize and secure your critical business data for better decision making.",
      services: [
        "Data Entry & Cleaning",
        "Database Maintenance",
        "Data Analysis",
        "Reporting & Visualization",
        "CRM Management"
      ]
    },
    {
      title: "General Admin",
      icon: FileText,
      description: "Versatile support for the miscellaneous tasks that keep your office running.",
      services: [
        "Transcription",
        "Meeting Minutes",
        "Research",
        "Presentation Design",
        "Spreadsheet Management"
      ]
    },
    {
      title: "Lead Generation",
      icon: PhoneForwarded,
      description: "Fill your pipeline with high-quality prospects ready for engagement.",
      services: [
        "Prospect Research",
        "List Building",
        "Email Outreach",
        "Social Media Prospecting",
        "Lead Qualification"
      ]
    },
    {
      title: "Cold Calling",
      icon: Phone,
      description: "Direct outreach to potential clients to spark interest and drive sales.",
      services: [
        "Script Development",
        "Outbound Calling",
        "Appointment Setting",
        "Follow-up Calls",
        "Voicemail Drops"
      ]
    },
    {
      title: "Sales Support",
      icon: Handshake,
      description: "Empower your sales team to close more deals faster.",
      services: [
        "CRM Updates",
        "Proposal Generation",
        "Contract Management",
        "Sales Reporting",
        "Pipeline Monitoring"
      ]
    },
    {
      title: "Customer Retention",
      icon: HeartHandshake,
      description: "Keep your existing customers happy and loyal for the long term.",
      services: [
        "Customer Onboarding",
        "Feedback Surveys",
        "Loyalty Programs",
        "Customer Support",
        "Account Reviews"
      ]
    },
    {
      title: "Business Process Outsourcing",
      icon: Briefcase,
      description: "Scale efficiently by outsourcing entire business functions.",
      services: [
        "Back-Office Support",
        "Data Processing",
        "Claims Processing",
        "Order Fulfillment",
        "Inventory Management"
      ]
    },
    {
      title: "Human Resources Outsourcing",
      icon: Users,
      description: "Manage your team effectively without the administrative burden.",
      services: [
        "Recruitment Support",
        "Onboarding & Offboarding",
        "Payroll Processing",
        "Benefits Administration",
        "Employee Records Management"
      ]
    },
    {
      title: "Finance & Accounting",
      icon: Calculator,
      description: "Maintain financial health with accurate bookkeeping and reporting.",
      services: [
        "Bookkeeping",
        "Invoicing & Billing",
        "Expense Tracking",
        "Financial Reporting",
        "Accounts Payable/Receivable"
      ]
    },
    {
      title: "Industry-Specific Services",
      icon: Factory,
      description: "Specialized support tailored to unique industry requirements.",
      services: [
        "Healthcare (Medical Billing, Scheduling)",
        "Real Estate (Listing Management, Transaction Coordination)",
        "Legal (Case Research, Document Management)",
        "E-commerce (Product Listing, Order Management)"
      ]
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-pyvot-primary mb-4"
          >
            Comprehensive Support for Every Stage
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            From specialized technical tasks to general administration, our AI-trained operators cover the entire spectrum of business needs.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceCategories.map((category, index) => (
            <ServiceCard key={index} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ComprehensiveServicesList;